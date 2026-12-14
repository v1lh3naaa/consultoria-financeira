import { redirect } from "next/navigation";
import Link from "next/link";
import { currentUser } from "@/lib/auth";
import PortalActions from "../../portal/portal-actions";
import ObligationManagement from "./obligation-management";
export const dynamic = "force-dynamic";
export default async function ObligationsPage() {
  const user = await currentUser(); if (!user) redirect("/login");
  const manager = user.perfis?.some((role: string) => ["Administrador", "Director"].includes(role)) ?? false;
  if (!manager && !user.perfis?.includes("Consultor")) redirect("/portal");
  return <main className="workspace-shell"><header className="workspace-header"><Link href="/gestao" className="workspace-brand">ORBISNEX<span>Obrigações fiscais</span></Link><nav className="workspace-links"><Link href="/gestao">Painel</Link><Link href="/gestao/clientes">Clientes</Link><Link href="/gestao/relatorios">Relatórios</Link><Link href="/portal">Conta</Link><PortalActions /></nav></header><section className="workspace-card workspace-wide"><p className="eyebrow">CALENDÁRIO EMPRESARIAL</p><h1>Obrigações fiscais</h1><p>Registe obrigações e datas limite confirmadas para cada empresa. O sistema não presume prazos legais.</p><ObligationManagement /></section></main>;
}
