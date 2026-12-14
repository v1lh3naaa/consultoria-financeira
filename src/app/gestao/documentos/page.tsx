import { redirect } from "next/navigation";
import Link from "next/link";
import { currentUser } from "@/lib/auth";
import DocumentManagement from "./document-management";

export const dynamic = "force-dynamic";

export default async function DocumentManagementPage() {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (!user.perfis?.some((role: string) => ["Administrador", "Director", "Consultor"].includes(role))) redirect("/portal");
  const manager = user.perfis.some((role: string) => ["Administrador", "Director"].includes(role));
  return <main className="workspace-shell"><header className="workspace-header"><Link href="/" className="workspace-brand">ORBISNEX<span>Documentos privados</span></Link><nav className="workspace-links"><Link href="/gestao/relatorios">Relatórios</Link><Link href="/gestao/indicadores">Indicadores</Link><Link href="/portal">Portal</Link></nav></header><section className="workspace-card workspace-wide"><p className="eyebrow">ARQUIVO EMPRESARIAL</p><h1>Documentos</h1><p>Ficheiros privados associados a clientes e relatórios, servidos após validação de permissões.</p><DocumentManagement manager={manager} consultantId={user.consultorId ?? null} /></section></main>;
}
