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
    details: { session_count: (sessionsRes.results || []).length },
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
  const nowIso = new Date().toISOString();
  const net = extractCfNetworkMeta(request);
  const ipHash = await hashIp(net.ipRaw, env);

  if (mode === 'expired') {
    const expiredRes = await env.DB
      .prepare('SELECT COUNT(*) AS cnt FROM survey_sessions WHERE expires_at < ?')
      .bind(nowIso)
      .first();
    const expiredCount = Number(expiredRes?.cnt || 0);

    await env.DB.batch([
      env.DB
        .prepare('DELETE FROM survey_step_events WHERE session_id IN (SELECT session_id FROM survey_sessions WHERE expires_at < ?)')
        .bind(nowIso),
      env.DB
        .prepare('DELETE FROM survey_answers WHERE session_id IN (SELECT session_id FROM survey_sessions WHERE expires_at < ?)')
        .bind(nowIso),
      env.DB
        .prepare('DELETE FROM survey_sessions WHERE expires_at < ?')
        .bind(nowIso),
    ]);

    await writeAuditLog(env.DB, {
      requestId,
      occurredAt: nowIso,
      actorType: 'admin',
      actorLabel: auth.username,
      action: 'admin_delete_expired',
      outcome: 'success',
      sourceChannel: 'web:admin',
      ipHash,
      details: { deleted_sessions: expiredCount },
    });

    return jsonResponse({ ok: true, deleted: expiredCount, mode: 'expired', request_id: requestId });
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
