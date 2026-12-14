"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import IndicatorChart, { IndicatorChartData } from "@/components/indicator-chart";
import { SkeletonReportDetail } from "@/app/components/Skeleton";

type Report = { id: number; codigo: string; titulo: string; descricao?: string | null; periodo: string; consultor: string; dataPublicacao?: string | null; estado: string; observacoes?: string | null };
export default function PortalReportDetail({ id }: { id: number }) {
  const [report, setReport] = useState<Report | null>(null); const [charts, setCharts] = useState<IndicatorChartData[]>([]); const [error, setError] = useState("");
  useEffect(() => { void Promise.all([fetch(`/api/relatorios/${id}`, { cache: "no-store" }), fetch(`/api/relatorios/${id}/graficos`, { cache: "no-store" })]).then(async ([r, c]) => { const reportData = await r.json(); const chartData = await c.json(); if (!r.ok || !c.ok) throw new Error(reportData.mensagem || chartData.mensagem || "Relatório indisponível."); setReport(reportData); setCharts(chartData.graficos || []); }).catch((reason) => setError(reason instanceof Error ? reason.message : "Falha ao carregar relatório.")); }, [id]);
  if (error) return <section><p className="form-error" role="alert">{error}</p><Link className="auth-back" href="/portal/relatorios">Voltar aos relatórios</Link></section>;
  if (!report) return <SkeletonReportDetail />;
  return <article className="report-viewer"><Link className="auth-back" href="/portal/relatorios">← Todos os relatórios</Link><p className="eyebrow">{report.codigo} · {report.periodo}</p><h1>{report.titulo}</h1><p>{report.descricao || "Sem descrição."}</p><dl><dt>Consultor responsável</dt><dd>{report.consultor}</dd><dt>Publicado em</dt><dd>{report.dataPublicacao ? new Date(report.dataPublicacao).toLocaleDateString("pt-PT") : "—"}</dd></dl>{report.observacoes && <p className="workspace-note">{report.observacoes}</p>}{charts.length > 0 ? <div className="financial-chart-list">{charts.map((chart) => <IndicatorChart key={chart.indicador} chart={chart} />)}</div> : <p>Este relatório não tem gráficos associados.</p>}</article>;
}
