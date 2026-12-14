import PortalHeader from "../portal-header";
import PortalIndicators from "../portal-indicators";
import { requirePortalClient } from "../portal-access";
export const dynamic = "force-dynamic";
export default async function IndicatorsPage() { await requirePortalClient(); return <main className="workspace-shell"><PortalHeader /><section className="workspace-card workspace-wide"><p className="eyebrow">DADOS FINANCEIROS</p><h1>Indicadores</h1><PortalIndicators /></section></main>; }
