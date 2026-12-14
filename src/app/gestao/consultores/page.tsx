import { redirect } from "next/navigation";
import Link from "next/link";
import { currentUser } from "@/lib/auth";
import ConsultantManagement from "./consultant-management";

export const dynamic = "force-dynamic";

export default async function ConsultantManagementPage() {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (!user.perfis?.some((role: string) => ["Administrador", "Director"].includes(role))) redirect("/portal");
  return <main className="workspace-shell"><header className="workspace-header"><Link href="/" className="workspace-brand">ORBISNEX<span>Gestão de consultores</span></Link><nav className="workspace-links"><Link href="/gestao/clientes">Clientes</Link><Link href="/gestao/utilizadores">Utilizadores</Link><Link href="/portal">Portal</Link></nav></header><section className="workspace-card workspace-wide"><p className="eyebrow">GESTÃO DE EQUIPA</p><h1>Consultores</h1><p>Gira os perfis, contas e clientes atribuídos à equipa de consultoria.</p><ConsultantManagement /></section></main>;
}
