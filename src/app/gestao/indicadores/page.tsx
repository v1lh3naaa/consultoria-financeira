import { redirect } from "next/navigation";
import Link from "next/link";
import { currentUser } from "@/lib/auth";
import IndicatorManagement from "./indicator-management";

export const dynamic = "force-dynamic";

export default async function IndicatorManagementPage() {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (!user.perfis?.some((role: string) => ["Administrador", "Director", "Consultor"].includes(role))) redirect("/portal");
  const manager = user.perfis.some((role: string) => ["Administrador", "Director"].includes(role));
  return <main className="workspace-shell"><header className="workspace-header"><Link href="/" className="workspace-brand">ORBISNEX<span>Indicadores financeiros</span></Link><nav className="workspace-links"><Link href="/gestao/documentos">Documentos</Link><Link href="/gestao/relatorios">Relatórios</Link><Link href="/portal">Portal</Link></nav></header><section className="workspace-card workspace-wide"><p className="eyebrow">DADOS FINANCEIROS · AOA</p><h1>Indicadores financeiros</h1><p>Registe valores mensais, importe uma folha Excel e compare períodos.</p><IndicatorManagement manager={manager} consultantId={user.consultorId ?? null} /></section></main>;
}
