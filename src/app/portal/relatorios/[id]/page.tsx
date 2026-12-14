import { notFound } from "next/navigation";
import PortalHeader from "../../portal-header";
import PortalReportDetail from "../../portal-report-detail";
import { requirePortalClient } from "../../portal-access";
export const dynamic = "force-dynamic";
export default async function ReportDetailPage({ params }: { params: Promise<{ id: string }> }) { await requirePortalClient(); const { id } = await params; if (!/^\d+$/.test(id)) notFound(); return <main className="workspace-shell"><PortalHeader /><section className="workspace-card workspace-wide"><p className="eyebrow">RELATÓRIO FINANCEIRO</p><PortalReportDetail id={Number(id)} /></section></main>; }
