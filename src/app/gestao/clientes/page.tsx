import { redirect } from "next/navigation";
import Link from "next/link";
import { currentUser } from "@/lib/auth";
import ClientManagement from "./client-management";

export const dynamic = "force-dynamic";

export default async function ClientManagementPage() {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (!user.perfis?.some((role: string) => ["Administrador", "Director"].includes(role))) redirect("/portal");
  return <main className="workspace-shell"><header className="workspace-header"><Link href="/" className="workspace-brand">ORBISNEX<span>Gestão de clientes</span></Link><nav className="workspace-links"><Link href="/gestao/consultores">Consultores</Link><Link href="/gestao/utilizadores">Utilizadores</Link><Link href="/portal">Portal</Link></nav></header><section className="workspace-card workspace-wide"><p className="eyebrow">GESTÃO EMPRESARIAL</p><h1>Clientes</h1><p>Consulte, pesquise e actualize os registos e contas de acesso das empresas.</p><ClientManagement /></section></main>;
}
