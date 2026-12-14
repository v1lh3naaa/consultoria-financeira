import { NextResponse } from "next/server";
import { apiBaseUrl, isSameOrigin, publicError, SESSION_COOKIE } from "@/lib/auth";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ mensagem: "Pedido inválido." }, { status: 403 });
  let credentials: { email?: string; palavraPasse?: string };
  try { credentials = await request.json(); } catch { return NextResponse.json({ mensagem: "Dados inválidos." }, { status: 400 }); }

  try {
    const upstream = await fetch(`${apiBaseUrl()}/api/auth/login`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials), cache: "no-store",
    });
    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) return NextResponse.json({ mensagem: publicError(upstream, data) }, { status: upstream.status });
    const response = NextResponse.json({ nomeCompleto: data.nomeCompleto, email: data.email, perfis: data.perfis, clienteId: data.clienteId });
    response.cookies.set(SESSION_COOKIE, data.token, {
      httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax",
      path: "/", maxAge: Math.max(0, Math.floor((new Date(data.expiraEm).getTime() - Date.now()) / 1000)),
    });
    return response;
  } catch {
    return NextResponse.json({ mensagem: "Não foi possível contactar o serviço de autenticação." }, { status: 502 });
  }
}
