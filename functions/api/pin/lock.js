import { clearPinCookie, isSameOrigin, jsonResponse } from '../../../shared/security.js';

export async function onRequestPost(context) {
  const { request, data } = context;
  const requestId = data.requestId || crypto.randomUUID();

  if (!isSameOrigin(request)) {
    return jsonResponse({ ok: false, error: 'Cross-origin request rejected', request_id: requestId }, 403);
  }

  return jsonResponse(
    { ok: true, request_id: requestId },
    200,
    { 'Set-Cookie': clearPinCookie() }
  );
}
