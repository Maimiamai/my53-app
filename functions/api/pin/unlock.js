import {
  clampString,
  createPinCookie,
  extractCfNetworkMeta,
  hashIp,
  isPinConfigured,
  isSameOrigin,
  jsonResponse,
  readBoundedJson,
  timingSafeStringEqual,
  writeAuditLog,
} from '../../../shared/security.js';

export async function onRequestPost(context) {
  const { request, env, data } = context;
  const requestId = data.requestId || crypto.randomUUID();

  if (!isSameOrigin(request)) {
    return jsonResponse({ ok: false, error: 'Cross-origin request rejected', request_id: requestId }, 403);
  }
  if (!isPinConfigured(env)) {
    return jsonResponse({
      ok: false,
      error: 'ยังไม่ได้ตั้งค่ารหัส SITE_PIN ใน Cloudflare Pages Secrets',
      request_id: requestId,
    }, 503);
  }

  const bodyRes = await readBoundedJson(request, 2048);
  if (!bodyRes.ok) {
    return jsonResponse({ ok: false, error: bodyRes.error, request_id: requestId }, bodyRes.status);
  }

  const net = extractCfNetworkMeta(request);
  const ipHash = await hashIp(net.ipRaw, env);
  const attemptKey = `pin:${ipHash}`;
  const now = new Date();
  const nowIso = now.toISOString();
  const windowStartIso = new Date(now.getTime() - 15 * 60 * 1000).toISOString();

  // Brute-force lockout via D1 login_attempts: max 5 failures per 15 minutes per hashed IP
  if (env.DB) {
    const fails = await env.DB
      .prepare('SELECT COUNT(*) AS cnt FROM login_attempts WHERE ip_hash = ? AND succeeded = 0 AND attempted_at >= ?')
      .bind(attemptKey, windowStartIso)
      .first();

    if (fails && Number(fails.cnt) >= 5) {
      await writeAuditLog(env.DB, {
        requestId,
        occurredAt: nowIso,
        actorType: 'system',
        action: 'site_pin_unlock',
        outcome: 'denied',
        sourceChannel: 'web:pin',
        ipHash,
        details: { reason: 'rate_limited' },
      });
      return jsonResponse(
        { ok: false, error: 'ใส่รหัส PIN ผิดเกิน 5 ครั้ง กรุณารอ 15 นาที', request_id: requestId },
        429,
        { 'Retry-After': '900' }
      );
    }
  }

  const providedPin = clampString(bodyRes.data.pin, 64);
  const pinOk = providedPin.length > 0 && await timingSafeStringEqual(providedPin, env.SITE_PIN);

  if (!pinOk) {
    if (env.DB) {
      await env.DB
        .prepare('INSERT INTO login_attempts (ip_hash, attempted_at, succeeded) VALUES (?, ?, 0)')
        .bind(attemptKey, nowIso)
        .run();
      await writeAuditLog(env.DB, {
        requestId,
        occurredAt: nowIso,
        actorType: 'system',
        action: 'site_pin_unlock',
        outcome: 'denied',
        sourceChannel: 'web:pin',
        ipHash,
        details: { reason: 'invalid_pin' },
      });
    }
    return jsonResponse({ ok: false, error: 'รหัส PIN ไม่ถูกต้อง', request_id: requestId }, 401);
  }

  const cookie = await createPinCookie(env);
  if (!cookie) {
    return jsonResponse({ ok: false, error: 'Failed to create PIN cookie', request_id: requestId }, 500);
  }

  if (env.DB) {
    const pruneCutoffIso = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();
    await env.DB.batch([
      env.DB.prepare('DELETE FROM login_attempts WHERE ip_hash = ? AND succeeded = 0').bind(attemptKey),
      env.DB.prepare('DELETE FROM login_attempts WHERE attempted_at < ?').bind(pruneCutoffIso),
      env.DB.prepare('INSERT INTO login_attempts (ip_hash, attempted_at, succeeded) VALUES (?, ?, 1)').bind(attemptKey, nowIso),
    ]);
    await writeAuditLog(env.DB, {
      requestId,
      occurredAt: nowIso,
      actorType: 'system',
      action: 'site_pin_unlock',
      outcome: 'success',
      sourceChannel: 'web:pin',
      ipHash,
    });
  }

  return jsonResponse({ ok: true, request_id: requestId }, 200, { 'Set-Cookie': cookie });
}
