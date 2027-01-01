import {
  RETENTION_DAYS,
  clampString,
  extractCfNetworkMeta,
  hashIp,
  isSameOrigin,
  jsonResponse,
  readBoundedJson,
  sanitizeDeviceMeta,
  signSurveyToken,
  timingSafeStringEqual,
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

  const net = extractCfNetworkMeta(request);
  const ipHash = await hashIp(net.ipRaw, env);

  // Optional invite code gate when configured in Cloudflare Pages env vars
  if (typeof env.INVITE_CODE === 'string' && env.INVITE_CODE.length > 0) {
    const providedCode = clampString(body.invite_code, 80);
    const ok = await timingSafeStringEqual(providedCode, env.INVITE_CODE);
    if (!ok) {
      context.waitUntil(writeAuditLog(env.DB, {
        requestId,
        actorType: 'respondent_unverified',
        action: 'survey_start',
        outcome: 'denied',
        sourceChannel: 'web:survey',
        ipHash,
        details: { reason: 'invalid_invite_code' },
      }));
      return jsonResponse({ ok: false, error: 'รหัสเชิญไม่ถูกต้อง', request_id: requestId }, 403);
    }
  }

  // Per-IP start rate limit: max 20 new sessions per hour
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const recent = await env.DB
    .prepare('SELECT COUNT(*) AS cnt FROM survey_sessions WHERE ip_hash = ? AND started_at >= ?')
    .bind(ipHash, oneHourAgo)
    .first();
  if (recent && Number(recent.cnt) >= 20) {
    return jsonResponse({ ok: false, error: 'เริ่มแบบสอบถามบ่อยเกินไป กรุณารอสักครู่', request_id: requestId }, 429);
  }

  const sessionId = crypto.randomUUID();
  const sessionToken = await signSurveyToken(sessionId, env);
  if (!sessionToken) {
    return jsonResponse({ ok: false, error: 'Survey signing key not configured yet', request_id: requestId }, 503);
  }

  const now = new Date();
  const startedAt = now.toISOString();
  const expiresAt = new Date(now.getTime() + RETENTION_DAYS * 24 * 60 * 60 * 1000).toISOString();
  const respondentName = clampString(body.respondent_name, 80) || null;
  const inviteRef = clampString(body.invite_ref, 64) || null;
  const deviceMetaJson = sanitizeDeviceMeta(body.device_meta);

  await env.DB
    .prepare(
      `INSERT INTO survey_sessions (
        session_id, invite_ref, respondent_name, respondent_verified, mode, status,
        started_at, last_active_at, completed_at, expires_at,
        ip_hash, ip_raw, cf_country, cf_region, cf_city, cf_asn, cf_isp, cf_timezone, cf_colo,
        user_agent, device_meta_json, last_question_step, answered_count
      ) VALUES (?, ?, ?, 0, 'core18', 'in_progress', ?, ?, NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0)`
    )
    .bind(
      sessionId,
      inviteRef,
      respondentName,
      startedAt,
      startedAt,
      expiresAt,
      ipHash,
      net.ipRaw,
      net.cfCountry,
      net.cfRegion,
      net.cfCity,
      net.cfAsn,
      net.cfIsp,
      net.cfTimezone,
      net.cfColo,
      net.userAgent,
      deviceMetaJson
    )
    .run();

  await writeAuditLog(env.DB, {
    requestId,
    occurredAt: startedAt,
    actorType: 'respondent_unverified',
    actorLabel: respondentName || 'anonymous',
    action: 'survey_start',
    outcome: 'success',
    sourceChannel: 'web:survey',
    ipHash,
    details: { session_id: sessionId, mode: 'core18', invite_ref: inviteRef },
  });

  return jsonResponse({
    ok: true,
    session_id: sessionId,
    session_token: sessionToken,
    expires_at: expiresAt,
    request_id: requestId,
  }, 201);
}
