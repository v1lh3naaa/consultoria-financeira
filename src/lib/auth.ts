import { cookies } from "next/headers";

export const SESSION_COOKIE = "orbisnex_session";
const developmentApi = "http://localhost:5169";

export function apiBaseUrl() {
  const configured = process.env.API_BASE_URL;
  if (configured) return configured.replace(/\/$/, "");
  if (process.env.NODE_ENV !== "production") return developmentApi;
  throw new Error("API_BASE_URL não está configurado.");
}

export async function sessionToken() {
  return (await cookies()).get(SESSION_COOKIE)?.value;
}

export async function currentUser() {
  const token = await sessionToken();
  if (!token) return null;
  try {
    const response = await fetch(`${apiBaseUrl()}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

export function publicError(response: Response, body: unknown) {
  if (body && typeof body === "object" && "mensagem" in body) {
    return String((body as { mensagem: unknown }).mensagem);
  }
  if (body && typeof body === "object" && "erros" in body) {
    return (body as { erros: unknown[] }).erros.map(String).join(" ");
  }
  return response.status === 401 ? "Email ou palavra-passe inválidos." : "Não foi possível concluir o pedido.";
}
