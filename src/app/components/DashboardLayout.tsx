"use client";

import { ReactNode, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import BrandLogo from "@/app/components/BrandLogo";
import { useTheme } from "@/app/components/ThemeProvider";
import { useSidebarPreference } from "@/app/components/DashboardPreferences";

type PrivateUser = {
  nomeCompleto: string;
  email: string;
  perfis: string[];
  clienteId?: number | null;
  clienteNome?: string | null;
  consultorId?: number | null;
};
type NavItem = { label: string; href: string; icon: string };

const clientItems: NavItem[] = [
  { label: "Visão Geral", href: "/portal", icon: "overview" },
  { label: "Relatórios Financeiros", href: "/portal/relatorios", icon: "reports" },
  { label: "Indicadores Financeiros", href: "/portal/indicadores", icon: "indicators" },
  { label: "Gráficos", href: "/portal/graficos", icon: "charts" },
  { label: "Documentos", href: "/portal/documentos", icon: "documents" },
  { label: "Obrigações Fiscais", href: "/portal/obrigacoes", icon: "calendar" },
  { label: "Notificações", href: "/portal/notificacoes", icon: "notifications" },
  { label: "Dados da Empresa", href: "/portal/empresa", icon: "company" },
];
const staffItems = [
  { label: "Visão Geral", href: "/gestao", icon: "overview" },
  { label: "Clientes", href: "/gestao/clientes", icon: "company", roles: ["Administrador", "Director"] },
  { label: "Meus Clientes", href: "/gestao/meus-clientes", icon: "company", roles: ["Consultor"] },
  { label: "Consultores", href: "/gestao/consultores", icon: "team", roles: ["Administrador", "Director"] },
  { label: "Utilizadores", href: "/gestao/utilizadores", icon: "users", roles: ["Administrador"] },
  { label: "Relatórios Financeiros", href: "/gestao/relatorios", icon: "reports", roles: ["Administrador", "Director", "Consultor"] },
  { label: "Indicadores Financeiros", href: "/gestao/indicadores", icon: "indicators", roles: ["Administrador", "Director", "Consultor"] },
  { label: "Documentos", href: "/gestao/documentos", icon: "documents", roles: ["Administrador", "Director", "Consultor"] },
  { label: "Obrigações Fiscais", href: "/gestao/obrigacoes", icon: "calendar", roles: ["Administrador", "Director", "Consultor"] },
  { label: "Notificações", href: "/gestao/notificacoes", icon: "notifications", roles: ["Administrador", "Director", "Consultor"] },
  { label: "Auditoria e Histórico", href: "/gestao/auditoria", icon: "audit", roles: ["Administrador", "Director", "Consultor"] },
  { label: "Estado das Configurações", href: "/gestao/configuracoes", icon: "settings", roles: ["Administrador"] },
];

const pageTitles: Record<string, string> = {
  "/portal": "Visão Geral", "/portal/empresa": "Dados da Empresa", "/portal/relatorios": "Relatórios Financeiros",
  "/portal/indicadores": "Indicadores Financeiros", "/portal/graficos": "Gráficos", "/portal/documentos": "Documentos",
  "/portal/obrigacoes": "Obrigações Fiscais", "/portal/notificacoes": "Notificações", "/portal/seguranca": "Definições da Conta",
  "/portal/definicoes": "Definições da Conta", "/gestao": "Visão Geral", "/gestao/clientes": "Clientes",
  "/gestao/meus-clientes": "Meus Clientes", "/gestao/consultores": "Consultores", "/gestao/utilizadores": "Utilizadores",
  "/gestao/relatorios": "Relatórios Financeiros", "/gestao/indicadores": "Indicadores Financeiros", "/gestao/documentos": "Documentos",
  "/gestao/obrigacoes": "Obrigações Fiscais", "/gestao/notificacoes": "Notificações", "/gestao/auditoria": "Auditoria e Histórico",
  "/gestao/configuracoes": "Estado das Configurações", "/gestao/definicoes": "Definições da Conta",
};
function Icon({ name }: { name: string }) {
  const paths: Record<string, ReactNode> = {
    overview: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></>,
    reports: <><path d="M7 3h8l4 4v14H7z"/><path d="M15 3v5h5M10 13h6M10 17h6"/></>,
    indicators: <><path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 6-7"/></>,
    charts: <><path d="M4 19V5M4 19h17"/><path d="M7 15v-3M12 15V8M17 15V5"/></>,
    documents: <><path d="M7 3h8l4 4v14H7z"/><path d="M15 3v5h5M10 13h6M10 17h6"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 14h3M8 17h7"/></>,
    notifications: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    company: <><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 8h2M14 8h2M8 12h2M14 12h2M10 21v-5h4v5"/></>,
    team: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v2"/></>,
    users: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v2"/></>,
    audit: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M11 7v4l3 2"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.1 1.9-2 3.4-2.2-.6a8 8 0 0 1-2 .9L14 23h-4l-.4-2.3a8 8 0 0 1-2-.9l-2.2.6-2-3.4 1.1-1.9a8 8 0 0 1 0-2.2l-1.1-1.9 2-3.4 2.2.6a8 8 0 0 1 2-.9L10 4h4l.4 2.3a8 8 0 0 1 2 .9l2.2-.6 2 3.4-1.1 1.9a8 8 0 0 1-.1 2.2Z"/></>,
    account: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
    collapse: <><path d="m15 18-6-6 6-6"/></>,
  };
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.overview}</svg>;
}

export default function DashboardLayout({ children, user, area }: { children: ReactNode; user: PrivateUser; area: "staff" | "portal" }) {
  const pathname = usePathname();
  const router = useRouter();
  const { preference, setPreference } = useTheme();
  const isClient = user.perfis.includes("Cliente");
  const roles = user.perfis;
  const isAdmin = roles.includes("Administrador");
  const [collapsed, setCollapsed] = useSidebarPreference();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const mobileOpen = mobileOpenPath === pathname;
  useEffect(() => {
    if (!mobileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMobileOpenPath(null); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen]);

  const items = useMemo(() => {
    if (isClient || area === "portal" && !roles.some((role) => ["Administrador", "Director", "Consultor"].includes(role))) return clientItems;
    return staffItems.filter((item) => !item.roles || item.roles.some((role) => roles.includes(role)));
  }, [area, isClient, roles]);
  const accountHref = isClient ? "/portal/definicoes" : "/gestao/definicoes";
  const navItems = [...items, { label: "Definições da Conta", href: accountHref, icon: "account" }];
  const pageTitle = pageTitles[pathname] || (pathname.startsWith("/portal/relatorios/") ? "Relatório Financeiro" : "Área de Trabalho");
  const roleLabel = roles.join(" · ");

  function toggleCollapsed() {
    setCollapsed(!collapsed);
  }
  async function logout() {
    await fetch("/api/session/logout", { method: "POST" });
    router.replace("/login");
    router.refresh();
  }

  return <div className="dashboard-frame" data-collapsed={collapsed} data-mobile-open={mobileOpen}>
    <a className="skip-to-content" href="#main-content">Saltar para o conteúdo</a>
    {mobileOpen && <button type="button" className="dashboard-overlay" aria-label="Fechar menu" onClick={() => setMobileOpenPath(null)} />}
    <aside className="dashboard-sidebar" aria-label="Navegação principal">
      <div className="dashboard-brand-row"><Link href={isClient ? "/portal" : "/gestao"} aria-label="Orbisnex - Visão Geral"><BrandLogo appearance="light" orientation={collapsed ? "symbol" : "horizontal"} className="dashboard-logo" /></Link>
        <button type="button" className="sidebar-collapse" onClick={toggleCollapsed} aria-label={collapsed ? "Expandir menu" : "Recolher menu"} aria-expanded={!collapsed}><Icon name="collapse" /></button>
      </div>
      <div className="sidebar-user"><span className="sidebar-avatar" aria-hidden="true">{user.nomeCompleto.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}</span><span className="sidebar-user-copy"><strong>{user.nomeCompleto}</strong><small>{roleLabel}</small></span></div>
      <nav className="sidebar-nav" aria-label="Módulos">
        <p className="sidebar-section-label">{isClient ? "A MINHA EMPRESA" : "ESPAÇO DE TRABALHO"}</p>
        {navItems.map((item) => {
          const active = item.href === "/portal" || item.href === "/gestao" ? pathname === item.href : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return <Link key={item.href} href={item.href} onClick={() => setMobileOpenPath(null)} className={`sidebar-link${active ? " is-active" : ""}`} aria-current={active ? "page" : undefined} title={collapsed ? item.label : undefined} aria-label={collapsed ? item.label : undefined}>
            <Icon name={item.icon} /><span>{item.label}</span><span className="sidebar-tooltip" aria-hidden="true">{item.label}</span>
          </Link>;
        })}
      </nav>
      <div className="sidebar-footer"><div className="sidebar-footer-brand">ORBISNEX <span>Consultoria · Soluções · Resultados</span></div><button type="button" className="sidebar-logout" onClick={logout} title={collapsed ? "Terminar sessão" : undefined}><span aria-hidden="true">↪</span><span>Terminar sessão</span></button></div>
    </aside>
    <div className="dashboard-main">
      <header className="dashboard-topbar">
        <button type="button" className="mobile-menu-button" onClick={() => setMobileOpenPath(pathname)} aria-label="Abrir menu" aria-expanded={mobileOpen}><Icon name="menu" /></button>
        <div className="dashboard-page-heading"><p>{isClient ? (user.clienteNome || "Portal do Cliente") : "ORBISNEX · ÁREA PRIVADA"}</p><h1>{pageTitle}</h1></div>
        <div className="dashboard-top-actions"><Link href={isClient ? "/portal/notificacoes" : "/gestao/notificacoes"} className="quick-link"><Icon name="notifications" /><span>Notificações</span></Link><Link href={accountHref} className="top-user" aria-label="Abrir Definições da Conta"><span className="sidebar-avatar">{user.nomeCompleto.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}</span><span><strong>{user.nomeCompleto}</strong><small>{isAdmin ? "Administrador" : roleLabel}</small></span></Link></div>
      </header>
      <div id="main-content" className="dashboard-content">{children}</div>
      <footer className="dashboard-mobile-footer"><button type="button" onClick={() => setPreference(preference === "dark" ? "light" : "dark")}>Alternar tema</button><button type="button" onClick={logout}>Terminar sessão</button></footer>
    </div>
  </div>;
}

