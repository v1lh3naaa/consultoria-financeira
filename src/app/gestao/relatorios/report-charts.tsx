"use client";

import { useEffect, useState } from "react";
import IndicatorChart, { IndicatorChartData } from "@/components/indicator-chart";

const options = [
  ["Receitas", "Receitas"], ["Custos", "Custos"], ["Despesas", "Despesas"], ["ResultadoBruto", "Resultado bruto"],
  ["ResultadoLiquido", "Resultado líquido"], ["MargemLucroPercentagem", "Margem de lucro"], ["FluxoCaixa", "Fluxo de caixa"],
  ["Activos", "Activos"], ["Passivos", "Passivos"], ["CapitalProprio", "Capital próprio"], ["Liquidez", "Liquidez"],
  ["EndividamentoPercentagem", "Endividamento"], ["RentabilidadePercentagem", "Rentabilidade (ROA)"]
] as const;
type ChartResponse = { estado: string; graficos: IndicatorChartData[] };

export default function ReportCharts({ reportId, editable }: { reportId: number; editable: boolean }) {
  const [data, setData] = useState<ChartResponse | null>(null); const [selected, setSelected] = useState<string[]>([]); const [type, setType] = useState("Linha");
  const [busy, setBusy] = useState(false); const [error, setError] = useState(""); const [message, setMessage] = useState("");
  useEffect(() => { const timer = setTimeout(() => { void fetch(`/api/relatorios/${reportId}/graficos`, { cache: "no-store" }).then(async (response) => { const result = await response.json(); if (!response.ok) throw new Error(result.mensagem || "Falha ao carregar gráficos."); setData(result); setSelected(result.graficos.map((chart: IndicatorChartData) => chart.indicador)); setType(result.graficos[0]?.tipoGrafico || "Linha"); }).catch((reason) => setError(reason instanceof Error ? reason.message : "Falha ao carregar gráficos.")); }, 0); return () => clearTimeout(timer); }, [reportId]);
  async function save() {
    setBusy(true); setError(""); setMessage("");
    try { const response = await fetch(`/api/relatorios/${reportId}/graficos`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tipoGrafico: type, indicadores: selected }) }); const result = await response.json().catch(() => ({})); if (!response.ok) throw new Error(result.mensagem || "Falha ao guardar a selecção."); const refresh = await fetch(`/api/relatorios/${reportId}/graficos`, { cache: "no-store" }); const updated = await refresh.json(); if (!refresh.ok) throw new Error(updated.mensagem || "Falha ao actualizar a pré-visualização."); setData(updated); setMessage("Gráficos guardados no relatório."); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Falha ao guardar gráficos."); } finally { setBusy(false); }
  }
  return <section className="report-chart-editor"><header><h3>Gráficos do relatório</h3>{!editable && <span>Bloqueados após publicação</span>}</header>{editable && <><fieldset disabled={busy}><legend>Indicadores a apresentar (máximo 6)</legend><div className="chart-option-grid">{options.map(([key, label]) => <label key={key}><input type="checkbox" checked={selected.includes(key)} disabled={!selected.includes(key) && selected.length >= 6} onChange={(event) => setSelected((current) => event.target.checked ? [...current, key] : current.filter((item) => item !== key))} />{label}</label>)}</div><label className="chart-type-label">Visualização<select value={type} onChange={(event) => setType(event.target.value)}><option value="Linha">Linha · evolução</option><option value="Barras">Barras · comparação</option></select></label></fieldset><button className="auth-submit" disabled={busy || selected.length < 1 || selected.length > 6} onClick={() => void save()}>{busy ? "A guardar…" : "Guardar selecção"}</button></>}{message && <p className="form-success" role="status">{message}</p>}{error && <p className="form-error" role="alert">{error}</p>}{data?.graficos.length ? <div className="financial-chart-list">{data.graficos.map((chart) => <IndicatorChart key={chart.indicador} chart={chart} />)}</div> : <p>Sem gráficos seleccionados.</p>}</section>;
}
