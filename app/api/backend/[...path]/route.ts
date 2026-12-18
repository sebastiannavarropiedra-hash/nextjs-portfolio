import type { NextRequest } from "next/server";

// La dirección base del backend puede cambiarse desde las variables de Vercel.
const BACKEND_URL =
  process.env.BACKEND_URL || "https://backendportfolio-8r5l.onrender.com";

// Solo dejamos pasar las secciones de la API que usa este frontend.
const ALLOWED_ROOTS = new Set([
  "auth",
  "sendemail",
  "test",
  "update",
  "usuarios",
]);

// Este puente hace la llamada desde nuestra app y conserva las cookies de sesión.
async function forwardToBackend(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;

  // Revisamos el camino para que el puente no acepte direcciones ajenas a la API.
  if (
    path.length === 0 ||
    !ALLOWED_ROOTS.has(path[0]) ||
    path.some(
      (segment) =>
        !/^[\w.-]+$/.test(segment) || segment === "." || segment === ".."
    )
  ) {
    return Response.json(
      { error: "Invalid backend API path" },
      { status: 404 }
    );
  }

  // El navegador envía la cookie al frontend; aquí la reenviamos al backend.
  const headers = new Headers();
  const cookie = request.headers.get("cookie");
  const contentType = request.headers.get("content-type");

  if (cookie) headers.set("cookie", cookie);
  if (contentType) headers.set("content-type", contentType);

  const body =
    request.method === "GET" || request.method === "HEAD"
      ? undefined
      : await request.arrayBuffer();

  // Si Render no responde, devolvemos un error claro en vez de dejar la petición colgada.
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
    return Response.json(
      { error: "Backend API is unavailable" },
      { status: 502 }
    );
  }

  // La respuesta incluye la cookie para que el navegador la guarde en este sitio.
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
    upstream.status === 204 ||
    upstream.status === 205 ||
    upstream.status === 304
      ? null
      : await upstream.arrayBuffer();

  return new Response(responseBody, {
    status: upstream.status,
    headers: responseHeaders,
  });
}

// Cada método HTTP permitido usa el mismo puente hacia el backend.
export const GET = forwardToBackend;
export const POST = forwardToBackend;
export const PUT = forwardToBackend;
export const DELETE = forwardToBackend;
