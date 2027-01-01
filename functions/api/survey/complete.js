import {
  clampString,
  extractCfNetworkMeta,
  hashIp,
  isSameOrigin,
  jsonResponse,
  readBoundedJson,
  verifySurveyToken,
  writeAuditLog,
} from '../../../shared/security.js';

export async function onRequestPost(context) {
  const { request, env, data } = context;
  const requestId = data.requestId || crypto.randomUUID();

  if (!isSameOrigin(request)) {
    return jsonResponse({ ok: false, error: 'Cross-origin request rejected', request_id: requestId }, 403);
  }
  if (!env.DB) {
    return jsonResponse({ ok: false, error: 'Database binding unavailable', request_id: requestId }, 503);
  }

  const bodyRes = await readBoundedJson(request);
  if (!bodyRes.ok) {
    return jsonResponse({ ok: false, error: bodyRes.error, request_id: requestId }, bodyRes.status);
  }
  const body = bodyRes.data;

  const sessionId = clampString(body.session_id, 64);
  const sessionToken = clampString(body.session_token, 128);
  const tokenOk = await verifySurveyToken(sessionId, sessionToken, env);
  if (!tokenOk) {
    return jsonResponse({ ok: false, error: 'Invalid session credentials', request_id: requestId }, 401);
  }

  const session = await env.DB
    .prepare('SELECT session_id, respondent_name FROM survey_sessions WHERE session_id = ?')
    .bind(sessionId)
    .first();
  if (!session) {
    return jsonResponse({ ok: false, error: 'Session not found', request_id: requestId }, 404);
  }

  const completedAt = new Date().toISOString();
  const net = extractCfNetworkMeta(request);
  const ipHash = await hashIp(net.ipRaw, env);

  await env.DB
    .prepare(
      `UPDATE survey_sessions
       SET status = 'completed',
           completed_at = COALESCE(completed_at, ?),
           last_active_at = ?,
           answered_count = (SELECT COUNT(*) FROM survey_answers WHERE session_id = ? AND skipped = 0 AND (choice_value IS NOT NULL OR note_text IS NOT NULL))
       WHERE session_id = ?`
    )
    .bind(completedAt, completedAt, sessionId, sessionId)
    .run();

  await writeAuditLog(env.DB, {
    requestId,
    occurredAt: completedAt,
    actorType: 'respondent_unverified',
    actorLabel: session.respondent_name || 'anonymous',
    action: 'survey_complete',
    outcome: 'success',
    sourceChannel: 'web:survey',
    ipHash,
    details: { session_id: sessionId },
  });

  return jsonResponse({
    ok: true,
    completed_at: completedAt,
    request_id: requestId,
  });
}
