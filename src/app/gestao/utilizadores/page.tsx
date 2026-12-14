import { redirect } from "next/navigation";
import Link from "next/link";
import { currentUser } from "@/lib/auth";
import UserManagement from "./user-management";

export const dynamic = "force-dynamic";

export default async function UserManagementPage() {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (!user.perfis?.includes("Administrador")) redirect("/portal");
  return <main className="workspace-shell"><header className="workspace-header"><Link href="/" className="workspace-brand">ORBISNEX<span>Gestão de utilizadores</span></Link><nav className="workspace-links"><Link href="/gestao/clientes">Clientes</Link><Link href="/gestao/consultores">Consultores</Link><Link href="/portal">Portal</Link></nav></header><section className="workspace-card workspace-wide"><p className="eyebrow">ADMINISTRAÇÃO</p><h1>Utilizadores</h1><p>Contas, perfis e estado de acesso. As alterações de segurança invalidam sessões anteriores.</p><UserManagement /></section></main>;
}
