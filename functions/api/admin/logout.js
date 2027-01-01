import {
  clearAdminCookie,
  extractCfNetworkMeta,
  hashIp,
  isSameOrigin,
  jsonResponse,
  verifyAdminRequest,
  writeAuditLog,
} from '../../../shared/security.js';

export async function onRequestPost(context) {
  const { request, env, data } = context;
  const requestId = data.requestId || crypto.randomUUID();

  if (!isSameOrigin(request)) {
    return jsonResponse({ ok: false, error: 'Cross-origin request rejected', request_id: requestId }, 403);
  }

  const auth = await verifyAdminRequest(request, env);
  if (auth.ok && env.DB) {
    const net = extractCfNetworkMeta(request);
    const ipHash = await hashIp(net.ipRaw, env);
    await writeAuditLog(env.DB, {
      requestId,
      actorType: 'admin',
      actorLabel: auth.username,
      action: 'admin_logout',
      outcome: 'success',
      sourceChannel: 'web:admin',
      ipHash,
    });
  }

  return jsonResponse(
    { ok: true, request_id: requestId },
    200,
    { 'Set-Cookie': clearAdminCookie() }
  );
}
