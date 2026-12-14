"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { ThemePreference } from "@/app/components/ThemeProvider";
import { useTheme } from "@/app/components/ThemeProvider";
import { useSidebarPreference } from "@/app/components/DashboardPreferences";
import ChangePasswordForm from "@/app/portal/change-password-form";
import { SkeletonCompanyFields } from "@/app/components/Skeleton";

type AccountUser = { nomeCompleto: string; email: string; perfis: string[]; clienteNome?: string | null; clienteId?: number | null; consultorId?: number | null };
export default function AccountSettings({ user }: { user: AccountUser }) {
  const { preference, setPreference } = useTheme();
  const [collapsed, setCollapsed] = useSidebarPreference();
  const [company, setCompany] = useState<Record<string, unknown> | null>(null);
  const [companyError, setCompanyError] = useState("");
  const isClient = user.perfis.includes("Cliente");

  useEffect(() => {
    if (!isClient) return;
    void fetch("/api/portal/empresa", { cache: "no-store" }).then(async (response) => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.mensagem || "Não foi possível carregar os dados da empresa.");
      setCompany(data);
    }).catch((error: unknown) => setCompanyError(error instanceof Error ? error.message : "Não foi possível carregar os dados da empresa."));
  }, [isClient]);

  function updateSidebarPreference() {
    setCollapsed(!collapsed);
  }

  return <div className="account-settings">
    <section className="settings-panel" aria-labelledby="settings-profile-title">
      <div className="settings-panel-heading"><span className="settings-icon">01</span><div><h2 id="settings-profile-title">Perfil</h2><p>Informação actualmente disponível para esta conta.</p></div></div>
      <dl className="settings-profile-grid"><div><dt>Nome completo</dt><dd>{user.nomeCompleto}</dd></div><div><dt>Email</dt><dd>{user.email}</dd></div><div><dt>Perfil de acesso</dt><dd>{user.perfis.join(" · ")}</dd></div>
        {isClient && <div><dt>Empresa associada</dt><dd>{user.clienteNome || (user.clienteId ? `Empresa ${user.clienteId}` : "Não associada")}</dd></div>}
        {!isClient && user.consultorId && <div><dt>Registo de consultor</dt><dd>#{user.consultorId}</dd></div>}
      </dl>
      {isClient && <div className="settings-subsection"><h3>Dados da empresa</h3>{companyError ? <p className="form-error" role="alert">{companyError}</p> : !company ? <SkeletonCompanyFields fields={8} /> : <dl className="settings-profile-grid">{["nome", "codigo", "nif", "email", "telefone", "provincia", "municipio", "sectorActividade"].map((key) => company[key] ? <div key={key}><dt>{({ nome: "Empresa", codigo: "Código", nif: "NIF", email: "Email", telefone: "Telefone", provincia: "Província", municipio: "Município", sectorActividade: "Actividade" } as Record<string, string>)[key]}</dt><dd>{String(company[key])}</dd></div> : null)}</dl>}</div>}
      <p className="settings-readonly-note">A API actual não disponibiliza edição do perfil. Para corrigir estes dados, contacte o Administrador.</p>
    </section>

    <section className="settings-panel" aria-labelledby="settings-security-title">
      <div className="settings-panel-heading"><span className="settings-icon">02</span><div><h2 id="settings-security-title">Segurança</h2><p>Proteja o acesso à sua conta.</p></div></div>
      <div className="settings-session"><strong>Sessão autenticada</strong><span>O acesso utiliza um cookie protegido HttpOnly. O token não é exposto ao JavaScript do navegador.</span><span>Perfil validado pela API em cada pedido privado.</span></div>
      <details className="password-panel settings-password"><summary>Alterar palavra-passe</summary><ChangePasswordForm /></details>
      <Link className="settings-text-link" href="/recuperar-palavra-passe">Recuperar palavra-passe</Link>
      <p className="settings-readonly-note">Termine a sessão no menu lateral para sair da conta.</p>
    </section>

    <section className="settings-panel" aria-labelledby="settings-appearance-title">
      <div className="settings-panel-heading"><span className="settings-icon">03</span><div><h2 id="settings-appearance-title">Aparência</h2><p>Escolha como a área privada é apresentada.</p></div></div>
      <label className="settings-select-label" htmlFor="theme-preference">Tema</label>
      <select id="theme-preference" className="settings-select" value={preference} onChange={(event) => setPreference(event.target.value as ThemePreference)}>
        <option value="light">Claro</option><option value="dark">Escuro</option><option value="system">Automático (sistema operativo)</option>
      </select>
      <div className="settings-sidebar-choice"><div><strong>Menu lateral</strong><span>{collapsed ? "Recolhido — ícones visíveis" : "Expandido — ícones e nomes visíveis"}</span></div><button type="button" className="small-action" onClick={updateSidebarPreference}>{collapsed ? "Expandir" : "Recolher"}</button></div>
      <p className="settings-readonly-note">Tema e menu ficam guardados localmente neste navegador e não são sincronizados entre dispositivos.</p>
    </section>

    <section className="settings-panel" aria-labelledby="settings-preferences-title">
      <div className="settings-panel-heading"><span className="settings-icon">04</span><div><h2 id="settings-preferences-title">Preferências</h2><p>Opções suportadas pela versão actual.</p></div></div>
      <div className="settings-preference-row"><div><strong>Notificações</strong><span>As notificações da aplicação podem ser consultadas na respectiva área. Não existe ainda uma API para configurar preferências de envio.</span></div><Link href={isClient ? "/portal/notificacoes" : "/gestao/notificacoes"}>Abrir notificações</Link></div>
      <div className="settings-preference-row"><div><strong>Apresentação</strong><span>O recolhimento da navegação pode ser alterado acima ou pelo botão no topo da Sidebar.</span></div></div>
    </section>

    <section className="settings-panel" aria-labelledby="settings-account-title">
      <div className="settings-panel-heading"><span className="settings-icon">05</span><div><h2 id="settings-account-title">Informação da Conta</h2><p>Identidade e acesso na plataforma Orbisnex.</p></div></div>
      <dl className="settings-profile-grid"><div><dt>Perfil de acesso</dt><dd>{user.perfis.join(" · ")}</dd></div>{user.clienteId && <div><dt>Identificador da empresa</dt><dd>{user.clienteId}</dd></div>}{user.consultorId && <div><dt>Identificador do consultor</dt><dd>{user.consultorId}</dd></div>}<div><dt>Plataforma</dt><dd>Orbisnex · Consultoria · Soluções · Resultados</dd></div></dl>
      <p className="settings-readonly-note">A API de sessão não fornece a data de registo nem a expiração exacta do token para apresentação nesta página.</p>
    </section>
  </div>;
}

