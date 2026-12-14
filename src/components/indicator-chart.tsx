"use client";

export type ChartPoint = { periodo: string; valor: number | null; moeda?: string };
export type IndicatorChartData = { indicador: string; titulo: string; tipoGrafico: "Linha" | "Barras"; pontos: ChartPoint[] };

const percentMetrics = new Set(["MargemLucroPercentagem", "EndividamentoPercentagem", "RentabilidadePercentagem"]);
function formatted(value: number, metric: string) {
  if (percentMetrics.has(metric)) return `${value.toFixed(2)}%`;
  if (metric === "Liquidez") return `${value.toFixed(2)}x`;
  return new Intl.NumberFormat("pt-PT", { style: "currency", currency: "AOA", maximumFractionDigits: 2 }).format(value);
}

export default function IndicatorChart({ chart }: { chart: IndicatorChartData }) {
  const points = chart.pontos.filter((point) => point.valor !== null);
  if (!points.length) return <article className="financial-chart"><h3>{chart.titulo}</h3><p>Sem valores disponíveis para este indicador.</p></article>;
  const width = 720; const height = 250; const left = 62; const right = 18; const top = 20; const bottom = 42;
  const values = points.map((point) => point.valor as number); const min = Math.min(0, ...values); const max = Math.max(0, ...values); const span = max - min || 1;
  const x = (index: number) => points.length === 1 ? (left + width - right) / 2 : left + index * (width - left - right) / (points.length - 1);
  const y = (value: number) => top + (max - value) * (height - top - bottom) / span;
  const zero = y(0); const barWidth = Math.max(6, Math.min(34, (width - left - right) / points.length * 0.55));
  const path = points.map((point, index) => `${index ? "L" : "M"}${x(index)},${y(point.valor as number)}`).join(" ");
  return <article className="financial-chart"><header><h3>{chart.titulo}</h3><span>{chart.tipoGrafico === "Linha" ? "Evolução" : "Comparação"}</span></header><svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${chart.titulo} por período`} preserveAspectRatio="none">
    <line x1={left} y1={top} x2={left} y2={height - bottom} className="chart-axis" /><line x1={left} y1={zero} x2={width - right} y2={zero} className="chart-axis" />
    <text x="4" y={top + 5} className="chart-scale">{formatted(max, chart.indicador)}</text><text x="4" y={height - bottom + 4} className="chart-scale">{formatted(min, chart.indicador)}</text>
    {chart.tipoGrafico === "Linha" ? <><path d={path} className="chart-line" />{points.map((point, index) => <g key={point.periodo}><circle cx={x(index)} cy={y(point.valor as number)} r="5" className="chart-point"><title>{point.periodo}: {formatted(point.valor as number, chart.indicador)}</title></circle><text x={x(index)} y={height - 12} textAnchor="middle" className="chart-label">{point.periodo}</text></g>)}</> : points.map((point, index) => { const value = point.valor as number; const topY = y(Math.max(0, value)); const bottomY = y(Math.min(0, value)); return <g key={point.periodo}><rect x={x(index) - barWidth / 2} y={topY} width={barWidth} height={Math.max(1, bottomY - topY)} rx="3" className="chart-bar"><title>{point.periodo}: {formatted(value, chart.indicador)}</title></rect><text x={x(index)} y={height - 12} textAnchor="middle" className="chart-label">{point.periodo}</text></g>; })}
  </svg><div className="chart-values">{points.map((point) => <span key={point.periodo}><strong>{point.periodo}</strong> {formatted(point.valor as number, chart.indicador)}</span>)}</div></article>;
}
