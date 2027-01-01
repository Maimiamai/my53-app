import { isAdminConfigured, jsonResponse, verifyAdminRequest } from '../../../shared/security.js';

export async function onRequestGet(context) {
  const { request, env, data } = context;
  const requestId = data.requestId || crypto.randomUUID();

  if (!isAdminConfigured(env)) {
    return jsonResponse({
      ok: false,
      authenticated: false,
      configured: false,
      request_id: requestId,
    }, 503);
  }

  const auth = await verifyAdminRequest(request, env);
  if (!auth.ok) {
    return jsonResponse({
      ok: false,
      authenticated: false,
      configured: true,
      request_id: requestId,
    }, 401);
  }

  return jsonResponse({
    ok: true,
    authenticated: true,
    configured: true,
    username: auth.username,
    request_id: requestId,
  });
}
