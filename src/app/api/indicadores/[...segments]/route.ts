import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { apiBaseUrl, isSameOrigin, publicError, SESSION_COOKIE } from "@/lib/auth";

function allowed(segments: string[], method: string) {
  if (segments.length === 1 && segments[0] === "modelo-importacao") return method === "GET";
  if (segments.length === 1 && segments[0] === "importar") return method === "POST";
  if (segments.length === 1 && segments[0] === "comparar") return method === "GET";
  return segments.length === 1 && /^\d+$/.test(segments[0]) && (method === "GET" || method === "PUT");
}

async function relay(request: Request, context: { params: Promise<{ segments: string[] }> }, method: string) {
  if (method !== "GET" && !isSameOrigin(request)) return NextResponse.json({ mensagem: "Pedido inválido." }, { status: 403 });
  const { segments } = await context.params;
  if (!allowed(segments, method)) return NextResponse.json({ mensagem: "Pedido inválido." }, { status: 400 });
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return NextResponse.json({ mensagem: "Sessão inexistente." }, { status: 401 });
  try {
    const headers: Record<string, string> = { Authorization: `Bearer ${token}` };
    let body: BodyInit | undefined;
    if (method === "PUT") { headers["Content-Type"] = "application/json"; body = await request.text(); }
    if (method === "POST") { const form = await request.formData(); body = form; }
    const query = segments[0] === "comparar" ? new URL(request.url).search : "";
    const response = await fetch(`${apiBaseUrl()}/api/indicadores/${segments[0]}${query}`, { method, headers, body, cache: "no-store" });
    if (response.status === 204) return new NextResponse(null, { status: 204 });
    if (segments[0] === "modelo-importacao" && response.ok) return new NextResponse(response.body, { status: response.status, headers: { "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "Content-Disposition": "attachment; filename=modelo-indicadores-orbisnex.xlsx" } });
    const result = await response.json().catch(() => ({}));
    return response.ok ? NextResponse.json(result, { status: response.status }) : NextResponse.json({ mensagem: publicError(response, result), erros: result.erros }, { status: response.status });
  } catch { return NextResponse.json({ mensagem: "Serviço indisponível." }, { status: 502 }); }
}

export async function GET(request: Request, context: { params: Promise<{ segments: string[] }> }) { return relay(request, context, "GET"); }
export async function PUT(request: Request, context: { params: Promise<{ segments: string[] }> }) { return relay(request, context, "PUT"); }
export async function POST(request: Request, context: { params: Promise<{ segments: string[] }> }) { return relay(request, context, "POST"); }
