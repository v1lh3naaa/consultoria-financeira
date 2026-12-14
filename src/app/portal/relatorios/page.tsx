import PortalHeader from "../portal-header";
import PortalReports from "../portal-reports";
import { requirePortalClient } from "../portal-access";
export const dynamic = "force-dynamic";
export default async function ReportsPage() { await requirePortalClient(); return <main className="workspace-shell"><PortalHeader /><section className="workspace-card workspace-wide"><p className="eyebrow">ANÁLISES FINANCEIRAS</p><h1>Relatórios</h1><PortalReports /></section></main>; }
