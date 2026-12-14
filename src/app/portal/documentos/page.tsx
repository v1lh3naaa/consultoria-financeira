import PortalHeader from "../portal-header";
import PortalDocuments from "../portal-documents";
import { requirePortalClient } from "../portal-access";
export const dynamic = "force-dynamic";
export default async function DocumentsPage() { await requirePortalClient(); return <main className="workspace-shell"><PortalHeader /><section className="workspace-card workspace-wide"><p className="eyebrow">FICHEIROS PARTILHADOS</p><h1>Documentos</h1><PortalDocuments /></section></main>; }
