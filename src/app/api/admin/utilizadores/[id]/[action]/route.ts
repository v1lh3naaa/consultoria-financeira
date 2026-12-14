import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { apiBaseUrl, isSameOrigin, publicError, SESSION_COOKIE } from "@/lib/auth";

export async function PUT(request: Request, context: { params: Promise<{ id: string; action: string }> }) {
  if (!isSameOrigin(request)) return NextResponse.json({ mensagem: "Pedido inválido." }, { status: 403 });
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return NextResponse.json({ mensagem: "Sessão inexistente." }, { status: 401 });
  const { id, action } = await context.params;
  if (!/^[a-zA-Z0-9-]+$/.test(id) || !["perfis", "estado"].includes(action)) return NextResponse.json({ mensagem: "Pedido inválido." }, { status: 400 });
  try {
    const response = await fetch(`${apiBaseUrl()}/api/utilizadores/${encodeURIComponent(id)}/${action}`, { method: "PUT", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: await request.text(), cache: "no-store" });
    const body = await response.json().catch(() => ({}));
    return response.ok ? NextResponse.json(body, { status: response.status }) : NextResponse.json({ mensagem: publicError(response, body) }, { status: response.status });
  } catch { return NextResponse.json({ mensagem: "Serviço indisponível." }, { status: 502 }); }
}
