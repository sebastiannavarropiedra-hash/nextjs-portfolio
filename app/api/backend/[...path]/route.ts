import type { NextRequest } from "next/server";

const BACKEND_URL =
  process.env.BACKEND_URL || "https://backendportfolio-8r5l.onrender.com";
const ALLOWED_ROOTS = new Set(["auth", "sendemail", "test", "update", "usuarios"]);

async function forwardToBackend(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;

  if (
    path.length === 0 ||
    !ALLOWED_ROOTS.has(path[0]) ||
    path.some((segment) => !/^[\w.-]+$/.test(segment) || segment === "." || segment === "..")
  ) {
    return Response.json({ error: "Invalid backend API path" }, { status: 404 });
  }

  const headers = new Headers();
  const cookie = request.headers.get("cookie");
  const contentType = request.headers.get("content-type");

  if (cookie) headers.set("cookie", cookie);
  if (contentType) headers.set("content-type", contentType);

  const body =
    request.method === "GET" || request.method === "HEAD"
      ? undefined
      : await request.arrayBuffer();

  let upstream: Response;

  try {
    upstream = await fetch(`${BACKEND_URL}/api/${path.join("/")}`, {
      method: request.method,
      headers,
      body,
      cache: "no-store",
    });
  } catch (error) {
    console.error("Backend API request failed", error);
    return Response.json({ error: "Backend API is unavailable" }, { status: 502 });
  }

  const responseHeaders = new Headers();
  const upstreamContentType = upstream.headers.get("content-type");
  responseHeaders.set("cache-control", "no-store");

  if (upstreamContentType) {
    responseHeaders.set("content-type", upstreamContentType);
  }

  for (const setCookie of upstream.headers.getSetCookie()) {
    responseHeaders.append("set-cookie", setCookie);
  }

  const responseBody =
    upstream.status === 204 || upstream.status === 205 || upstream.status === 304
      ? null
      : await upstream.arrayBuffer();

  return new Response(responseBody, {
    status: upstream.status,
    headers: responseHeaders,
  });
}

export const GET = forwardToBackend;
export const POST = forwardToBackend;
export const PUT = forwardToBackend;
export const DELETE = forwardToBackend;
