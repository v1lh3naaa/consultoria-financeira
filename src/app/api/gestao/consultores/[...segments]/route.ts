import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { apiBaseUrl, isSameOrigin, publicError, SESSION_COOKIE } from "@/lib/auth";

function isAllowed(segments: string[], method: string) {
  if (!segments.length || !/^\d+$/.test(segments[0])) return false;
  if (segments.length === 1) return method === "GET" || method === "PUT";
  if (segments.length === 2) {
    return (["clientes"].includes(segments[1]) && method === "GET") ||
      (["historico", "conta"].includes(segments[1]) && method === "GET") ||
      (segments[1] === "estado" && method === "PUT") ||
      (segments[1] === "criar-conta" && method === "POST");
  }
  return false;
}

async function relay(request: Request, context: { params: Promise<{ segments: string[] }> }, method: string) {
  if (method !== "GET" && !isSameOrigin(request)) return NextResponse.json({ mensagem: "Pedido inválido." }, { status: 403 });
  const { segments } = await context.params;
  if (!isAllowed(segments, method)) return NextResponse.json({ mensagem: "Pedido inválido." }, { status: 400 });
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return NextResponse.json({ mensagem: "Sessão inexistente." }, { status: 401 });
  try {
    const response = await fetch(`${apiBaseUrl()}/api/consultores/${segments.join("/")}`, { method,
      headers: { Authorization: `Bearer ${token}`, ...(method === "GET" ? {} : { "Content-Type": "application/json" }) },
      ...(method === "GET" ? {} : { body: await request.text() }), cache: "no-store" });
    if (response.status === 204) return new NextResponse(null, { status: 204 });
    const body = await response.json().catch(() => ({}));
    return response.ok ? NextResponse.json(body, { status: response.status }) : NextResponse.json({ mensagem: publicError(response, body) }, { status: response.status });
  } catch { return NextResponse.json({ mensagem: "Serviço indisponível." }, { status: 502 }); }
}

export async function GET(request: Request, context: { params: Promise<{ segments: string[] }> }) { return relay(request, context, "GET"); }
export async function PUT(request: Request, context: { params: Promise<{ segments: string[] }> }) { return relay(request, context, "PUT"); }
export async function POST(request: Request, context: { params: Promise<{ segments: string[] }> }) { return relay(request, context, "POST"); }
