"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

export default function ForgotPasswordPage() {
  const [message, setMessage] = useState(""); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    try { const email = new FormData(event.currentTarget).get("email"); const response = await fetch("/api/auth/forgot-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) }); const data = await response.json(); if (!response.ok) setError(data.mensagem || "Pedido não concluído."); else setMessage(data.mensagem); }
    catch { setError("Serviço indisponível. Tente novamente mais tarde."); } finally { setBusy(false); }
  }
  return <main className="auth-shell"><section className="auth-card"><p className="eyebrow">RECUPERAÇÃO DE ACESSO</p><h1>Repor palavra-passe</h1><p>Indique o email associado à sua conta.</p><form className="auth-form" onSubmit={submit}><label htmlFor="email">Email</label><input id="email" type="email" name="email" required maxLength={256} />{error && <p className="form-error" role="alert">{error}</p>}{message && <p className="form-success" role="status">{message}</p>}<button className="auth-submit" disabled={busy}>{busy ? "A enviar…" : "Enviar instruções"}</button></form><Link className="auth-help" href="/login">Voltar ao acesso</Link></section></main>;
}
