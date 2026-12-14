import { NextResponse } from "next/server";
import { apiBaseUrl, isSameOrigin } from "@/lib/auth";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ mensagem: "Pedido inválido." }, { status: 403 });
  try {
    const response = await fetch(`${apiBaseUrl()}/api/auth/forgot-password`, { method: "POST", headers: { "Content-Type": "application/json" }, body: await request.text(), cache: "no-store" });
    return NextResponse.json(await response.json().catch(() => ({})), { status: response.status });
  } catch { return NextResponse.json({ mensagem: "Serviço indisponível." }, { status: 502 }); }
}
