import { MAX_BODY_BYTES, jsonResponse } from '../../shared/security.js';

function applyApiHeaders(response, requestId) {
  const headers = new Headers(response.headers);
  headers.set('X-Request-Id', requestId);
  headers.set('Cache-Control', 'no-store');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'DENY');
  headers.set('Referrer-Policy', 'no-referrer');
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export async function onRequest(context) {
  const requestId = crypto.randomUUID();
  context.data.requestId = requestId;

  const contentLength = context.request.headers.get('Content-Length');
  if (contentLength) {
    const parsedLen = Number(contentLength);
    if (Number.isFinite(parsedLen) && parsedLen > MAX_BODY_BYTES) {
      return applyApiHeaders(
        jsonResponse({ ok: false, error: 'Payload too large', request_id: requestId }, 413),
        requestId
      );
    }
  }

  try {
    const response = await context.next();
    return applyApiHeaders(response, requestId);
  } catch (err) {
    const pathname = new URL(context.request.url).pathname;
    console.error(JSON.stringify({
      message: 'api_unhandled_error',
      request_id: requestId,
      method: context.request.method,
      path: pathname,
      error: err instanceof Error ? err.message : String(err),
    }));
    return applyApiHeaders(
      jsonResponse({ ok: false, error: 'Internal server error', request_id: requestId }, 500),
      requestId
    );
  }
}
