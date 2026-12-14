import { NextResponse } from "next/server";
import { apiBaseUrl, isSameOrigin, SESSION_COOKIE } from "@/lib/auth";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ mensagem: "Pedido inválido." }, { status: 403 });
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) {
    try {
      await fetch(`${apiBaseUrl()}/api/auth/logout`, {
        method: "POST", headers: { Authorization: `Bearer ${token}` }, cache: "no-store",
      });
    } catch { /* A remoção do cookie local termina a sessão neste browser. */ }
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE, "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 0 });
  return response;
}
