"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function ChangePasswordForm() {
  const router = useRouter(); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setBusy(true); const form = new FormData(event.currentTarget);
    try { const response = await fetch("/api/session/change-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ palavraPasseActual: form.get("palavraPasseActual"), novaPalavraPasse: form.get("novaPalavraPasse") }) }); const data = await response.json().catch(() => ({})); if (!response.ok) { setError(data.mensagem || "Não foi possível alterar a palavra-passe."); return; } router.replace("/login"); router.refresh(); }
    catch { setError("Serviço indisponível."); } finally { setBusy(false); }
  }
  return <form className="auth-form" onSubmit={submit}><label>Palavra-passe actual<input type="password" name="palavraPasseActual" required autoComplete="current-password" /></label><label>Nova palavra-passe<input type="password" name="novaPalavraPasse" required minLength={10} autoComplete="new-password" /></label>{error && <p className="form-error">{error}</p>}<button className="auth-submit" disabled={busy}>{busy ? "A actualizar…" : "Actualizar palavra-passe"}</button></form>;
}
