import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { apiBaseUrl, publicError, SESSION_COOKIE } from "@/lib/auth";

export async function GET(request: Request) {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return NextResponse.json({ mensagem: "Sessão inexistente." }, { status: 401 });
  try {
    const response = await fetch(`${apiBaseUrl()}/api/auditoria${new URL(request.url).search}`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
    const body = await response.json().catch(() => ({}));
    return response.ok ? NextResponse.json(body, { status: response.status }) : NextResponse.json({ mensagem: publicError(response, body) }, { status: response.status });
  } catch { return NextResponse.json({ mensagem: "Serviço indisponível." }, { status: 502 }); }
}
