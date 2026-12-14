import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import PortalHeader from "./portal-header";
import PortalDashboard from "./portal-dashboard";
import PortalReports from "./portal-reports";
import ChangePasswordForm from "./change-password-form";

export const dynamic = "force-dynamic";
export default async function PortalPage() {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (!user.perfis?.some((role: string) => ["Cliente", "Consultor", "Director", "Administrador"].includes(role))) redirect("/login?erro=acesso");
  if (!user.perfis.includes("Cliente")) return <main className="workspace-shell"><PortalHeader staff /><section className="workspace-card"><p className="eyebrow">ÁREA DE TRABALHO</p><h1>Bem-vindo/a, {user.nomeCompleto}</h1><p>Conta: {user.email}</p><p className="workspace-note">Utilize os módulos de gestão para preparar análises financeiras e documentos.</p><details className="password-panel"><summary>Alterar palavra-passe</summary><ChangePasswordForm /><small>Após a alteração, terá de iniciar sessão novamente.</small></details></section></main>;
  return <main className="workspace-shell"><PortalHeader /><section className="workspace-card workspace-wide"><p className="eyebrow">ÁREA RESERVADA</p><h1>Bem-vindo/a, {user.nomeCompleto}</h1><p>Conta: {user.email}</p><div className="profile-grid">{user.clienteNome && <div><span>Empresa</span><strong>{user.clienteNome}</strong></div>}{user.clienteId && <div><span>Código de acesso</span><strong>{user.clienteId}</strong></div>}</div><PortalDashboard /><PortalReports /><details className="password-panel"><summary>Alterar palavra-passe</summary><ChangePasswordForm /><small>Após a alteração, terá de iniciar sessão novamente.</small></details></section></main>;
}
