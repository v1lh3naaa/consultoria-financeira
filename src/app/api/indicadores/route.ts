import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { apiBaseUrl, isSameOrigin, publicError, SESSION_COOKIE } from "@/lib/auth";

async function relay(request: Request, method: "GET" | "POST") {
  if (method === "POST" && !isSameOrigin(request)) return NextResponse.json({ mensagem: "Pedido inválido." }, { status: 403 });
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return NextResponse.json({ mensagem: "Sessão inexistente." }, { status: 401 });
  const query = method === "GET" ? new URL(request.url).search : "";
  try {
    const response = await fetch(`${apiBaseUrl()}/api/indicadores${query}`, { method,
      headers: { Authorization: `Bearer ${token}`, ...(method === "POST" ? { "Content-Type": "application/json" } : {}) },
      ...(method === "POST" ? { body: await request.text() } : {}), cache: "no-store" });
    if (response.status === 204) return new NextResponse(null, { status: 204 });
    const body = await response.json().catch(() => ({}));
    return response.ok ? NextResponse.json(body, { status: response.status }) : NextResponse.json({ mensagem: publicError(response, body), erros: body.erros }, { status: response.status });
  } catch { return NextResponse.json({ mensagem: "Serviço indisponível." }, { status: 502 }); }
}

export async function GET(request: Request) { return relay(request, "GET"); }
export async function POST(request: Request) { return relay(request, "POST"); }
