"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SkeletonReportList } from "@/app/components/Skeleton";

type Report = { id: number; codigo: string; titulo: string; periodo: string; consultor: string; dataPublicacao?: string | null };

export default function PortalReports() {
  const [reports, setReports] = useState<Report[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    void fetch("/api/relatorios?pagina=1&tamanhoPagina=50", { cache: "no-store" })
      .then(async (response) => { const data = await response.json(); if (!response.ok) throw new Error(data.mensagem || "Não foi possível carregar os relatórios."); setReports(data.items || []); })
      .catch((reason) => setError(reason instanceof Error ? reason.message : "Falha ao carregar relatórios."))
      .finally(() => setLoading(false));
  }, []);
  return <section className="portal-reports"><h2>Relatórios publicados</h2>{loading && <SkeletonReportList rows={4} />}{error && <p className="form-error" role="alert">{error}</p>}{!loading && !reports.length && !error && <p>Ainda não existem relatórios publicados para a sua empresa.</p>}{reports.map((report) => <Link className="portal-report-card" key={report.id} href={`/portal/relatorios/${report.id}`}><span><strong>{report.titulo}</strong><small>{report.codigo} · {report.periodo}</small></span><span>Consultar →</span></Link>)}</section>;
}
