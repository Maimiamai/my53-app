import { CORE_18_BY_STEP } from '../../../shared/survey_data.js';
import {
  clampString,
  extractCfNetworkMeta,
  hashIp,
  isSameOrigin,
  jsonResponse,
  readBoundedJson,
  verifySurveyToken,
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

  const stepNum = Number(body.question_step);
  if (!Number.isInteger(stepNum) || !CORE_18_BY_STEP[stepNum]) {
    return jsonResponse({ ok: false, error: 'Invalid question_step (expected 1..18)', request_id: requestId }, 400);
  }
  const qDef = CORE_18_BY_STEP[stepNum];

  const existing = await env.DB
    .prepare('SELECT session_id FROM survey_sessions WHERE session_id = ?')
    .bind(sessionId)
    .first();
  if (!existing) {
    return jsonResponse({ ok: false, error: 'Session not found', request_id: requestId }, 404);
  }

  const choiceValue = clampString(body.choice_value, 120) || null;
  const noteText = clampString(body.note_text, 2000) || null;
  const skipped = body.skipped ? 1 : 0;

  let durationMs = null;
  if (body.duration_ms !== undefined && body.duration_ms !== null && body.duration_ms !== '') {
    const parsedDur = Math.round(Number(body.duration_ms));
    if (Number.isFinite(parsedDur)) {
      durationMs = Math.max(0, Math.min(3600000, parsedDur));
    }
  }

  const savedAt = new Date().toISOString();
  const net = extractCfNetworkMeta(request);
  const ipHash = await hashIp(net.ipRaw, env);

  await env.DB.batch([
    env.DB
      .prepare(
        `INSERT INTO survey_answers (
          session_id, question_step, orig_question_id, section_key,
          choice_value, note_text, skipped, duration_ms, answered_at, request_id
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(session_id, question_step) DO UPDATE SET
          choice_value = excluded.choice_value,
          note_text = excluded.note_text,
          skipped = excluded.skipped,
          duration_ms = excluded.duration_ms,
          answered_at = excluded.answered_at,
          request_id = excluded.request_id`
      )
      .bind(
        sessionId,
        stepNum,
        qDef.origId,
        qDef.sectionKey,
        choiceValue,
        noteText,
        skipped,
        durationMs,
        savedAt,
        requestId
      ),
    env.DB
      .prepare(
        `INSERT INTO survey_step_events (
          session_id, question_step, orig_question_id,
          choice_value, note_text, skipped, duration_ms, saved_at, ip_hash, request_id
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        sessionId,
        stepNum,
        qDef.origId,
        choiceValue,
        noteText,
        skipped,
        durationMs,
        savedAt,
        ipHash,
        requestId
      ),
    env.DB
      .prepare(
        `UPDATE survey_sessions
         SET last_active_at = ?,
             last_question_step = MAX(last_question_step, ?),
             answered_count = (SELECT COUNT(*) FROM survey_answers WHERE session_id = ? AND skipped = 0 AND (choice_value IS NOT NULL OR note_text IS NOT NULL))
         WHERE session_id = ?`
      )
      .bind(savedAt, stepNum, sessionId, sessionId),
  ]);

  return jsonResponse({
    ok: true,
    saved_at: savedAt,
    question_step: stepNum,
    request_id: requestId,
  });
}
