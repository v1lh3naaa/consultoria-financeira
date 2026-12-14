import ResetPasswordForm from "./reset-form";
import Link from "next/link";

export const metadata = { robots: { index: false, follow: false }, referrer: "no-referrer" as const };

export default async function ResetPasswordPage({ searchParams }: PageProps<"/redefinir-palavra-passe">) {
  const params = await searchParams;
  const email = typeof params.email === "string" ? params.email : "";
  const token = typeof params.token === "string" ? params.token : "";
  return <main className="auth-shell"><section className="auth-card"><p className="eyebrow">SEGURANÇA DA CONTA</p><h1>Definir palavra-passe</h1><p>Escolha uma palavra-passe com pelo menos 10 caracteres, incluindo maiúscula, minúscula, número e símbolo.</p>{email && token ? <ResetPasswordForm email={email} token={token} /> : <p className="form-error">A ligação de recuperação está incompleta ou inválida.</p>}<Link className="auth-help" href="/login">Voltar ao acesso</Link></section></main>;
}
