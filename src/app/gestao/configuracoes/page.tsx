import { redirect } from "next/navigation";
import Link from "next/link";
import { currentUser } from "@/lib/auth";
import PortalActions from "../../portal/portal-actions";
import SystemSettings from "./system-settings";
export const dynamic = "force-dynamic";
export default async function SettingsPage() { const user = await currentUser(); if (!user) redirect("/login"); if (!user.perfis?.includes("Administrador")) redirect("/gestao"); return <main className="workspace-shell"><header className="workspace-header"><Link href="/gestao" className="workspace-brand">ORBISNEX<span>Configurações</span></Link><nav className="workspace-links"><Link href="/gestao">Painel</Link><Link href="/gestao/auditoria">Auditoria</Link><Link href="/gestao/utilizadores">Utilizadores</Link><Link href="/portal">Conta</Link><PortalActions /></nav></header><section className="workspace-card workspace-wide"><p className="eyebrow">CONFIGURAÇÃO DO SISTEMA</p><h1>Estado operacional</h1><SystemSettings /></section></main>; }
