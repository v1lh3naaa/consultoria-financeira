import { NextResponse } from "next/server";
import { apiBaseUrl, isSameOrigin, publicError } from "@/lib/auth";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ mensagem: "Pedido inválido." }, { status: 403 });
  try {
    const response = await fetch(`${apiBaseUrl()}/api/assistente/mensagem`, { method: "POST", headers: { "Content-Type": "application/json" }, body: await request.text(), cache: "no-store", signal: AbortSignal.timeout(30000) });
    const body = await response.json().catch(() => ({}));
    return response.ok ? NextResponse.json(body, { status: response.status }) : NextResponse.json({ mensagem: publicError(response, body) }, { status: response.status });
  } catch { return NextResponse.json({ mensagem: "Assistente temporariamente indisponível." }, { status: 502 }); }
}
