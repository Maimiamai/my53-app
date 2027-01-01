import {
  clampString,
  createAdminCookie,
  extractCfNetworkMeta,
  hashIp,
  isAdminConfigured,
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
  if (!env.DB) {
    return jsonResponse({ ok: false, error: 'ยังไม่ได้ผูกฐานข้อมูล D1 (DB)', request_id: requestId }, 503);
  }
  if (!isAdminConfigured(env)) {
    return jsonResponse({
      ok: false,
      error: 'ยังไม่ได้ตั้งค่า ADMIN_USERNAME และ ADMIN_PASSWORD ใน Cloudflare Pages Secrets',
      request_id: requestId,
    }, 503);
  }

  const bodyRes = await readBoundedJson(request, 4096);
  if (!bodyRes.ok) {
    return jsonResponse({ ok: false, error: bodyRes.error, request_id: requestId }, bodyRes.status);
  }

  const net = extractCfNetworkMeta(request);
  const ipHash = await hashIp(net.ipRaw, env);
  const now = new Date();
  const nowIso = now.toISOString();
  const windowStartIso = new Date(now.getTime() - 15 * 60 * 1000).toISOString();

  // D1-backed brute-force lockout: 5 failed attempts per IP in 15 minutes
  const fails = await env.DB
    .prepare('SELECT COUNT(*) AS cnt FROM login_attempts WHERE ip_hash = ? AND succeeded = 0 AND attempted_at >= ?')
    .bind(ipHash, windowStartIso)
    .first();

  if (fails && Number(fails.cnt) >= 5) {
    await writeAuditLog(env.DB, {
      requestId,
      occurredAt: nowIso,
      actorType: 'system',
      action: 'admin_login',
      outcome: 'denied',
      sourceChannel: 'web:admin',
      ipHash,
      details: { reason: 'rate_limited' },
    });
    return jsonResponse(
      { ok: false, error: 'ลองผิดเกิน 5 ครั้ง ระบบล็อกชั่วคราว 15 นาที', request_id: requestId },
      429,
      { 'Retry-After': '900' }
    );
  }

  const providedUser = clampString(bodyRes.data.username, 128);
  const providedPass = typeof bodyRes.data.password === 'string' ? bodyRes.data.password.slice(0, 256) : '';

  const [userOk, passOk] = await Promise.all([
    timingSafeStringEqual(providedUser, env.ADMIN_USERNAME),
    timingSafeStringEqual(providedPass, env.ADMIN_PASSWORD),
  ]);

  if (!userOk || !passOk) {
    await env.DB
      .prepare('INSERT INTO login_attempts (ip_hash, attempted_at, succeeded) VALUES (?, ?, 0)')
      .bind(ipHash, nowIso)
      .run();
    await writeAuditLog(env.DB, {
      requestId,
      occurredAt: nowIso,
      actorType: 'system',
      actorLabel: providedUser || 'unknown',
      action: 'admin_login',
      outcome: 'denied',
      sourceChannel: 'web:admin',
      ipHash,
      details: { reason: 'invalid_credentials' },
    });
    return jsonResponse({ ok: false, error: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง', request_id: requestId }, 401);
  }

  const cookie = await createAdminCookie(env.ADMIN_USERNAME, env);
  if (!cookie) {
    return jsonResponse({ ok: false, error: 'Failed to create session cookie', request_id: requestId }, 500);
  }

  // Record successful login and prune prior failed attempts for this IP
  const pruneCutoffIso = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();
  await env.DB.batch([
    env.DB.prepare('DELETE FROM login_attempts WHERE ip_hash = ? AND succeeded = 0').bind(ipHash),
    env.DB.prepare('DELETE FROM login_attempts WHERE attempted_at < ?').bind(pruneCutoffIso),
    env.DB.prepare('INSERT INTO login_attempts (ip_hash, attempted_at, succeeded) VALUES (?, ?, 1)').bind(ipHash, nowIso),
  ]);

  await writeAuditLog(env.DB, {
    requestId,
    occurredAt: nowIso,
    actorType: 'admin',
    actorLabel: env.ADMIN_USERNAME,
    action: 'admin_login',
    outcome: 'success',
    sourceChannel: 'web:admin',
    ipHash,
  });

  return jsonResponse(
    { ok: true, username: env.ADMIN_USERNAME, request_id: requestId },
    200,
    { 'Set-Cookie': cookie }
  );
}
