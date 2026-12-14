"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const data = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/session/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: data.get("email"), palavraPasse: data.get("password") }) });
      const result = await response.json();
      if (!response.ok) { setError(result.mensagem || "Não foi possível iniciar sessão."); return; }
      const destination = result.perfis?.includes("Administrador") ? "/gestao/utilizadores" : result.perfis?.includes("Director") ? "/gestao/clientes" : "/portal";
      router.replace(destination); router.refresh();
    } catch { setError("Não foi possível contactar o serviço. Tente novamente."); }
    finally { setBusy(false); }
  }
  return <form className="auth-form" onSubmit={submit}>
    <label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="username" required maxLength={256} />
    <label htmlFor="password">Palavra-passe</label><input id="password" name="password" type="password" autoComplete="current-password" required />
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="auth-submit" disabled={busy}>{busy ? "A validar…" : "Entrar"}</button>
  </form>;
}
