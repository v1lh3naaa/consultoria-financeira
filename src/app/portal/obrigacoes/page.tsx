import PortalHeader from "../portal-header";
import PortalObligations from "../portal-obligations";
import { requirePortalClient } from "../portal-access";
export const dynamic = "force-dynamic";
export default async function ObligationsPage() { await requirePortalClient(); return <main className="workspace-shell"><PortalHeader /><section className="workspace-card workspace-wide"><p className="eyebrow">CALENDÁRIO DA EMPRESA</p><h1>Obrigações fiscais</h1><PortalObligations /></section></main>; }
