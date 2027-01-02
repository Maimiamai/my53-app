import { CORE_18_QUESTIONS, SURVEY_SECTIONS } from '../../../shared/survey_data.js';
import {
  clampString,
  extractCfNetworkMeta,
  hashIp,
  isSameOrigin,
  isUuid,
  jsonResponse,
  verifyAdminRequest,
  writeAuditLog,
} from '../../../shared/security.js';

export async function onRequestGet(context) {
  const { request, env, data } = context;
  const requestId = data.requestId || crypto.randomUUID();

  const auth = await verifyAdminRequest(request, env);
  if (!auth.ok) {
    return jsonResponse({ ok: false, error: 'Unauthorized', request_id: requestId }, 401);
  }
  if (!env.DB) {
    return jsonResponse({ ok: false, error: 'Database binding unavailable', request_id: requestId }, 503);
  }

  const nowIso = new Date().toISOString();

  const [statsRow, ansCountRow, eventCountRow, sessionsRes, answersRes, eventsRes, auditRes] = await Promise.all([
    env.DB
      .prepare(
        `SELECT
          COUNT(*) AS total_sessions,
          SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completed_sessions,
          SUM(CASE WHEN expires_at < ? THEN 1 ELSE 0 END) AS expired_count
         FROM survey_sessions`
      )
      .bind(nowIso)
      .first(),
    env.DB.prepare('SELECT COUNT(*) AS cnt FROM survey_answers').first(),
    env.DB.prepare('SELECT COUNT(*) AS cnt FROM survey_step_events').first(),
    env.DB
      .prepare('SELECT * FROM survey_sessions ORDER BY last_active_at DESC LIMIT 100')
      .all(),
    env.DB
      .prepare(
        `SELECT * FROM survey_answers
         WHERE session_id IN (SELECT session_id FROM survey_sessions ORDER BY last_active_at DESC LIMIT 100)
         ORDER BY session_id, question_step ASC`
      )
      .all(),
    env.DB
      .prepare(
        `SELECT * FROM survey_step_events
         WHERE session_id IN (SELECT session_id FROM survey_sessions ORDER BY last_active_at DESC LIMIT 100)
         ORDER BY saved_at DESC, id DESC
         LIMIT 500`
      )
      .all(),
    env.DB
      .prepare('SELECT * FROM audit_logs ORDER BY occurred_at DESC, id DESC LIMIT 100')
      .all(),
  ]);

  let visitSummary = {
    total_visits: 0,
    unique_ips: 0,
    home_visits: 0,
    survey_visits: 0,
    other_visits: 0,
    expired_visits: 0,
  };
  let visits = [];
  let visitsTableReady = true;

  try {
    const [vStatsRow, vRowsRes] = await Promise.all([
      env.DB
        .prepare(
          `SELECT
            COUNT(*) AS total_visits,
            COUNT(DISTINCT ip_hash) AS unique_ips,
            SUM(CASE WHEN path = '/' THEN 1 ELSE 0 END) AS home_visits,
            SUM(CASE WHEN path = '/survey' THEN 1 ELSE 0 END) AS survey_visits,
            SUM(CASE WHEN path NOT IN ('/', '/survey') THEN 1 ELSE 0 END) AS other_visits,
            SUM(CASE WHEN expires_at < ? THEN 1 ELSE 0 END) AS expired_visits
           FROM page_visits`
        )
        .bind(nowIso)
        .first(),
      env.DB
        .prepare('SELECT * FROM page_visits ORDER BY visited_at DESC, id DESC LIMIT 250')
        .all(),
    ]);
    visitSummary = {
      total_visits: Number(vStatsRow?.total_visits || 0),
      unique_ips: Number(vStatsRow?.unique_ips || 0),
      home_visits: Number(vStatsRow?.home_visits || 0),
      survey_visits: Number(vStatsRow?.survey_visits || 0),
      other_visits: Number(vStatsRow?.other_visits || 0),
      expired_visits: Number(vStatsRow?.expired_visits || 0),
    };
    visits = vRowsRes.results || [];
  } catch (err) {
    visitsTableReady = false;
    console.error(JSON.stringify({
      message: 'page_visits_query_failed',
      request_id: requestId,
      error: err instanceof Error ? err.message : String(err),
    }));
  }

  const net = extractCfNetworkMeta(request);
  const ipHash = await hashIp(net.ipRaw, env);
  context.waitUntil(writeAuditLog(env.DB, {
    requestId,
    occurredAt: nowIso,
    actorType: 'admin',
    actorLabel: auth.username,
    action: 'admin_view_logs',
    outcome: 'success',
    sourceChannel: 'web:admin',
    ipHash,
    details: { session_count: (sessionsRes.results || []).length, visit_count: visits.length },
  }));

  return jsonResponse({
    ok: true,
    generated_at: nowIso,
    username: auth.username,
    sections: SURVEY_SECTIONS,
    questions: CORE_18_QUESTIONS,
    summary: {
      total_sessions: Number(statsRow?.total_sessions || 0),
      completed_sessions: Number(statsRow?.completed_sessions || 0),
      expired_count: Number(statsRow?.expired_count || 0),
      total_answers: Number(ansCountRow?.cnt || 0),
      total_events: Number(eventCountRow?.cnt || 0),
    },
    visits_table_ready: visitsTableReady,
    visit_summary: visitSummary,
    visits,
    sessions: sessionsRes.results || [],
    answers: answersRes.results || [],
    events: eventsRes.results || [],
    audit_logs: auditRes.results || [],
    request_id: requestId,
  });
}

export async function onRequestDelete(context) {
  const { request, env, data } = context;
  const requestId = data.requestId || crypto.randomUUID();

  if (!isSameOrigin(request)) {
    return jsonResponse({ ok: false, error: 'Cross-origin request rejected', request_id: requestId }, 403);
  }
  const auth = await verifyAdminRequest(request, env);
  if (!auth.ok) {
    return jsonResponse({ ok: false, error: 'Unauthorized', request_id: requestId }, 401);
  }
  if (!env.DB) {
    return jsonResponse({ ok: false, error: 'Database binding unavailable', request_id: requestId }, 503);
  }

  const url = new URL(request.url);
  const mode = clampString(url.searchParams.get('mode'), 24);
  const sessionId = clampString(url.searchParams.get('session_id'), 64);
  const visitIdParam = clampString(url.searchParams.get('visit_id'), 24);
  const nowIso = new Date().toISOString();
  const net = extractCfNetworkMeta(request);
  const ipHash = await hashIp(net.ipRaw, env);

  if (mode === 'visits') {
    const cntRow = await env.DB.prepare('SELECT COUNT(*) AS cnt FROM page_visits').first();
    const deletedCount = Number(cntRow?.cnt || 0);
    await env.DB.prepare('DELETE FROM page_visits').run();

    await writeAuditLog(env.DB, {
      requestId,
      occurredAt: nowIso,
      actorType: 'admin',
      actorLabel: auth.username,
      action: 'admin_delete_visits',
      outcome: 'success',
      sourceChannel: 'web:admin',
      ipHash,
      details: { deleted_visits: deletedCount },
    });

    return jsonResponse({ ok: true, deleted: deletedCount, mode: 'visits', request_id: requestId });
  }

  if (visitIdParam) {
    const visitId = Number(visitIdParam);
    if (!Number.isInteger(visitId) || visitId <= 0) {
      return jsonResponse({ ok: false, error: 'Invalid visit_id', request_id: requestId }, 400);
    }
    const exists = await env.DB.prepare('SELECT id FROM page_visits WHERE id = ?').bind(visitId).first();
    if (!exists) {
      return jsonResponse({ ok: false, error: 'Visit not found', request_id: requestId }, 404);
    }
    await env.DB.prepare('DELETE FROM page_visits WHERE id = ?').bind(visitId).run();

    await writeAuditLog(env.DB, {
      requestId,
      occurredAt: nowIso,
      actorType: 'admin',
      actorLabel: auth.username,
      action: 'admin_delete_visit',
      outcome: 'success',
      sourceChannel: 'web:admin',
      ipHash,
      details: { visit_id: visitId },
    });

    return jsonResponse({ ok: true, deleted: 1, visit_id: visitId, request_id: requestId });
  }

  if (mode === 'expired') {
    const expiredRes = await env.DB
      .prepare('SELECT COUNT(*) AS cnt FROM survey_sessions WHERE expires_at < ?')
      .bind(nowIso)
      .first();
    const expiredCount = Number(expiredRes?.cnt || 0);

    let expiredVisitsCount = 0;
    try {
      const evRow = await env.DB
        .prepare('SELECT COUNT(*) AS cnt FROM page_visits WHERE expires_at < ?')
        .bind(nowIso)
        .first();
      expiredVisitsCount = Number(evRow?.cnt || 0);
    } catch {}

    const stmts = [
      env.DB
        .prepare('DELETE FROM survey_step_events WHERE session_id IN (SELECT session_id FROM survey_sessions WHERE expires_at < ?)')
        .bind(nowIso),
      env.DB
        .prepare('DELETE FROM survey_answers WHERE session_id IN (SELECT session_id FROM survey_sessions WHERE expires_at < ?)')
        .bind(nowIso),
      env.DB
        .prepare('DELETE FROM survey_sessions WHERE expires_at < ?')
        .bind(nowIso),
    ];
    if (expiredVisitsCount > 0) {
      stmts.push(env.DB.prepare('DELETE FROM page_visits WHERE expires_at < ?').bind(nowIso));
    }
    await env.DB.batch(stmts);

    await writeAuditLog(env.DB, {
      requestId,
      occurredAt: nowIso,
      actorType: 'admin',
      actorLabel: auth.username,
      action: 'admin_delete_expired',
      outcome: 'success',
      sourceChannel: 'web:admin',
      ipHash,
      details: { deleted_sessions: expiredCount, deleted_visits: expiredVisitsCount },
    });

    return jsonResponse({ ok: true, deleted: expiredCount, deleted_visits: expiredVisitsCount, mode: 'expired', request_id: requestId });
  }

  if (isUuid(sessionId)) {
    const exists = await env.DB
      .prepare('SELECT session_id FROM survey_sessions WHERE session_id = ?')
      .bind(sessionId)
      .first();
    if (!exists) {
      return jsonResponse({ ok: false, error: 'Session not found', request_id: requestId }, 404);
    }

    await env.DB.batch([
      env.DB.prepare('DELETE FROM survey_step_events WHERE session_id = ?').bind(sessionId),
      env.DB.prepare('DELETE FROM survey_answers WHERE session_id = ?').bind(sessionId),
      env.DB.prepare('DELETE FROM survey_sessions WHERE session_id = ?').bind(sessionId),
    ]);

    await writeAuditLog(env.DB, {
      requestId,
      occurredAt: nowIso,
      actorType: 'admin',
      actorLabel: auth.username,
      action: 'admin_delete_session',
      outcome: 'success',
      sourceChannel: 'web:admin',
      ipHash,
      details: { session_id: sessionId },
    });

    return jsonResponse({ ok: true, deleted: 1, session_id: sessionId, request_id: requestId });
  }

  return jsonResponse({ ok: false, error: 'Specify ?mode=expired or valid ?session_id=<uuid>', request_id: requestId }, 400);
}
