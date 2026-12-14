import Link from "next/link";
import LoginForm from "./login-form";
import BrandLogo from "../components/BrandLogo";

export default function LoginPage() {
  return <main className="auth-shell"><Link href="/" className="auth-brand"><BrandLogo className="brand-logo" /></Link><section className="auth-card"><p className="eyebrow">ÁREA RESERVADA</p><h1>Aceder à Orbisnex</h1><p>Entre no portal com as credenciais da sua conta.</p><LoginForm /><Link className="auth-help" href="/recuperar-palavra-passe">Esqueceu-se da palavra-passe?</Link></section><Link className="auth-back" href="/">Voltar ao website</Link></main>;
}
