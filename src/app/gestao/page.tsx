import { redirect } from "next/navigation";
import Link from "next/link";
import { currentUser } from "@/lib/auth";
import PortalActions from "../portal/portal-actions";
import ManagementDashboard from "./dashboard";

export const dynamic = "force-dynamic";
export default async function ManagementPage() {
  const user = await currentUser();
  if (!user) redirect("/login");
  const manager = user.perfis?.some((role: string) => ["Administrador", "Director"].includes(role)) ?? false;
  const consultant = user.perfis?.includes("Consultor") ?? false;
  if (!manager && !consultant) redirect("/portal");
  const admin = user.perfis?.includes("Administrador") ?? false;
  return <main className="workspace-shell"><header className="workspace-header"><Link href="/gestao" className="workspace-brand">ORBISNEX<span>Painel de gestão</span></Link><nav className="workspace-links" aria-label="Navegação da gestão"><Link href="/gestao/clientes">Clientes</Link>{manager && <Link href="/gestao/consultores">Consultores</Link>}<Link href="/gestao/relatorios">Relatórios</Link><Link href="/gestao/indicadores">Indicadores</Link><Link href="/gestao/documentos">Documentos</Link><Link href="/gestao/obrigacoes">Obrigações</Link><Link href="/gestao/notificacoes">Notificações</Link><Link href="/gestao/auditoria">Auditoria</Link>{admin && <><Link href="/gestao/configuracoes">Configurações</Link><Link href="/gestao/utilizadores">Utilizadores</Link></>}</nav><PortalActions /></header><section className="workspace-card workspace-wide"><p className="eyebrow">{manager ? "GESTÃO E ADMINISTRAÇÃO" : "ESPAÇO DO CONSULTOR"}</p><h1>Bem-vindo/a, {user.nomeCompleto}</h1><p>Resumo das actividades e dados de trabalho acessíveis à sua conta.</p><ManagementDashboard manager={manager} admin={admin} /></section></main>;
}
