import PortalHeader from "../portal-header";
import PortalReports from "../portal-reports";
import { requirePortalClient } from "../portal-access";
export const dynamic = "force-dynamic";
export default async function ChartsPage() { await requirePortalClient(); return <main className="workspace-shell"><PortalHeader /><section className="workspace-card workspace-wide"><p className="eyebrow">VISUALIZAÇÃO DE TENDÊNCIAS</p><h1>Gráficos</h1><p>Os gráficos financeiros são disponibilizados dentro de cada relatório publicado.</p><PortalReports /></section></main>; }
