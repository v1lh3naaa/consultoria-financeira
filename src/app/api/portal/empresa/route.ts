import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { apiBaseUrl, publicError, SESSION_COOKIE } from "@/lib/auth";

export async function GET() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return NextResponse.json({ mensagem: "Sessão inexistente." }, { status: 401 });
  try {
    const headers = { Authorization: `Bearer ${token}` };
    const identity = await fetch(`${apiBaseUrl()}/api/auth/me`, { headers, cache: "no-store" });
    const user = await identity.json();
    if (!identity.ok) return NextResponse.json({ mensagem: publicError(identity, user) }, { status: identity.status });
    if (!user.perfis?.includes("Cliente") || !user.clienteId) return NextResponse.json({ mensagem: "Acesso reservado a clientes." }, { status: 403 });
    const response = await fetch(`${apiBaseUrl()}/api/clientes/${user.clienteId}`, { headers, cache: "no-store" });
    const data = await response.json().catch(() => ({}));
    return response.ok ? NextResponse.json(data, { status: response.status }) : NextResponse.json({ mensagem: publicError(response, data) }, { status: response.status });
  } catch { return NextResponse.json({ mensagem: "Serviço indisponível." }, { status: 502 }); }
}
