import PortalHeader from "../portal-header";
import ChangePasswordForm from "../change-password-form";
import { requirePortalClient } from "../portal-access";
export const dynamic = "force-dynamic";
export default async function SecurityPage() { await requirePortalClient(); return <main className="workspace-shell"><PortalHeader /><section className="workspace-card workspace-wide"><p className="eyebrow">CONTA E ACESSO</p><h1>Segurança</h1><p>Actualize a palavra-passe da sua conta. Depois da alteração, a sessão será terminada.</p><ChangePasswordForm /></section></main>; }
