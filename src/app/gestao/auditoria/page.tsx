import { redirect } from "next/navigation";
import Link from "next/link";
import { currentUser } from "@/lib/auth";
import PortalActions from "../../portal/portal-actions";
import AuditManagement from "./audit-management";
export const dynamic = "force-dynamic";
export default async function AuditPage() { const user = await currentUser(); if (!user) redirect("/login"); if (!user.perfis?.some((role: string) => ["Administrador", "Director", "Consultor"].includes(role))) redirect("/portal"); return <main className="workspace-shell"><header className="workspace-header"><Link href="/gestao" className="workspace-brand">ORBISNEX<span>Auditoria operacional</span></Link><nav className="workspace-links"><Link href="/gestao">Painel</Link><Link href="/gestao/obrigacoes">Obrigações</Link><Link href="/gestao/notificacoes">Notificações</Link><Link href="/portal">Conta</Link><PortalActions /></nav></header><section className="workspace-card workspace-wide"><p className="eyebrow">HISTÓRICO E CONTROLO</p><h1>Auditoria</h1><p>Eventos históricos disponíveis para o seu perfil. Consultores só visualizam o âmbito dos clientes atribuídos.</p><AuditManagement /></section></main>; }
