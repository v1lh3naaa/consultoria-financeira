import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { apiBaseUrl, isSameOrigin, publicError, SESSION_COOKIE } from "@/lib/auth";

async function relay(request: Request, context: { params: Promise<{ segments: string[] }> }) {
  if (!isSameOrigin(request)) return NextResponse.json({ mensagem: "Pedido inválido." }, { status: 403 });
  const { segments } = await context.params;
  const valid = segments.length === 1 && (segments[0] === "lidas" || (/^\d+$/.test(segments[0]) && request.method === "POST"));
  if (!valid || request.method !== "POST") return NextResponse.json({ mensagem: "Pedido inválido." }, { status: 400 });
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return NextResponse.json({ mensagem: "Sessão inexistente." }, { status: 401 });
  const path = segments[0] === "lidas" ? "lidas" : `${segments[0]}/lida`;
  try {
    const response = await fetch(`${apiBaseUrl()}/api/notificacoes/${path}`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
    if (response.status === 204) return new NextResponse(null, { status: 204 });
    const body = await response.json().catch(() => ({}));
    return response.ok ? NextResponse.json(body, { status: response.status }) : NextResponse.json({ mensagem: publicError(response, body) }, { status: response.status });
  } catch { return NextResponse.json({ mensagem: "Serviço indisponível." }, { status: 502 }); }
}
export async function POST(request: Request, context: { params: Promise<{ segments: string[] }> }) { return relay(request, context); }
