import { NextResponse } from "next/server";
import { apiBaseUrl, sessionToken } from "@/lib/auth";

export async function GET() {
  const token = await sessionToken();
  if (!token) return NextResponse.json({ mensagem: "Sessão inexistente." }, { status: 401 });
  try {
    const response = await fetch(`${apiBaseUrl()}/api/auth/me`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
    const body = await response.json().catch(() => ({}));
    return NextResponse.json(body, { status: response.status });
  } catch {
    return NextResponse.json({ mensagem: "Serviço indisponível." }, { status: 502 });
  }
}
