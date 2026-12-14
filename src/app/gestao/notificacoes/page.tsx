import { redirect } from "next/navigation";
import Link from "next/link";
import { currentUser } from "@/lib/auth";
import PortalActions from "../../portal/portal-actions";
import NotificationCenter from "../../shared/notification-center";
export const dynamic = "force-dynamic";
export default async function StaffNotificationsPage() { const user = await currentUser(); if (!user) redirect("/login"); if (!user.perfis?.some((role: string) => ["Administrador", "Director", "Consultor"].includes(role))) redirect("/portal"); return <main className="workspace-shell"><header className="workspace-header"><Link href="/gestao" className="workspace-brand">ORBISNEX<span>Notificações</span></Link><nav className="workspace-links"><Link href="/gestao">Painel</Link><Link href="/gestao/obrigacoes">Obrigações</Link><Link href="/portal">Conta</Link><PortalActions /></nav></header><section className="workspace-card workspace-wide"><p className="eyebrow">ACTUALIZAÇÕES DA CONTA</p><h1>Notificações</h1><NotificationCenter /></section></main>; }
