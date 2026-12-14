import { redirect } from "next/navigation";
import Link from "next/link";
import { currentUser } from "@/lib/auth";
import ReportManagement from "./report-management";

export const dynamic = "force-dynamic";

export default async function ReportManagementPage() {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (!user.perfis?.some((role: string) => ["Administrador", "Director", "Consultor"].includes(role))) redirect("/portal");
  const manager = user.perfis.some((role: string) => ["Administrador", "Director"].includes(role));
  return <main className="workspace-shell"><header className="workspace-header"><Link href="/" className="workspace-brand">ORBISNEX<span>Gestão de relatórios</span></Link><nav className="workspace-links"><Link href="/gestao/documentos">Documentos</Link><Link href="/gestao/indicadores">Indicadores</Link><Link href="/gestao/clientes">Clientes</Link><Link href="/gestao/consultores">Consultores</Link><Link href="/portal">Portal</Link></nav></header><section className="workspace-card workspace-wide"><p className="eyebrow">ANÁLISE FINANCEIRA</p><h1>Relatórios financeiros</h1><p>Prepare, submeta para revisão e publique relatórios por cliente.</p><ReportManagement manager={manager} consultantId={user.consultorId ?? null} /></section></main>;
}
