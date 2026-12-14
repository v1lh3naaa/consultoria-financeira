"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ResetPasswordForm({ email, token }: { email: string; token: string }) {
  const router = useRouter(); const [error, setError] = useState(""); const [done, setDone] = useState(false); const [busy, setBusy] = useState(false);
  useEffect(() => { window.history.replaceState(null, "", "/redefinir-palavra-passe"); }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const form = new FormData(event.currentTarget); const password = String(form.get("password") || "");
    if (password !== form.get("confirm")) { setError("As palavras-passe não coincidem."); setBusy(false); return; }
    try { const response = await fetch("/api/auth/reset-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, token, novaPalavraPasse: password }) }); const data = await response.json().catch(() => ({})); if (!response.ok) setError(data.mensagem || data.erros?.join(" ") || "Não foi possível repor a palavra-passe."); else setDone(true); }
    catch { setError("Serviço indisponível. Tente novamente."); } finally { setBusy(false); }
  }
  if (done) return <div><p className="form-success">Palavra-passe alterada com sucesso.</p><button className="auth-submit" onClick={() => router.replace("/login")}>Ir para o acesso</button></div>;
  return <form className="auth-form" onSubmit={submit}><label htmlFor="password">Nova palavra-passe</label><input id="password" name="password" type="password" required minLength={10} autoComplete="new-password" /><label htmlFor="confirm">Confirmar palavra-passe</label><input id="confirm" name="confirm" type="password" required minLength={10} autoComplete="new-password" />{error && <p className="form-error" role="alert">{error}</p>}<button className="auth-submit" disabled={busy}>{busy ? "A guardar…" : "Guardar palavra-passe"}</button></form>;
}
