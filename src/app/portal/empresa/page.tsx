import PortalHeader from "../portal-header";
import PortalCompany from "../portal-company";
import { requirePortalClient } from "../portal-access";
export const dynamic = "force-dynamic";
export default async function CompanyPage() { await requirePortalClient(); return <main className="workspace-shell"><PortalHeader /><section className="workspace-card workspace-wide"><p className="eyebrow">PERFIL EMPRESARIAL</p><h1>A sua empresa</h1><PortalCompany /></section></main>; }
