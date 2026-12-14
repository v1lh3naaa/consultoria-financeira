"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { SkeletonTable } from "@/app/components/Skeleton";

type Indicator = { id: number; clienteId: number; cliente: string; ano: number; mes: number; moeda: string; receitas: number; custos: number; despesas: number; resultadoBruto: number; resultadoLiquido: number; margemLucroPercentagem: number | null; fluxoCaixa: number; activos: number; passivos: number; capitalProprio: number; activosCorrentes: number; passivosCorrentes: number; liquidez: number | null; endividamentoPercentagem: number | null; rentabilidadePercentagem: number | null };
type Client = { id: number; codigo: string; nome: string };
const fields = ["receitas", "custos", "despesas", "fluxoCaixa", "activos", "passivos", "capitalProprio", "activosCorrentes", "passivosCorrentes"] as const;
const labels: Record<(typeof fields)[number], string> = { receitas: "Receitas", custos: "Custos", despesas: "Despesas", fluxoCaixa: "Fluxo de caixa", activos: "Activos", passivos: "Passivos", capitalProprio: "Capital prÃ³prio", activosCorrentes: "Activos correntes", passivosCorrentes: "Passivos correntes" };
const money = (value: number) => new Intl.NumberFormat("pt-PT", { style: "currency", currency: "AOA", maximumFractionDigits: 2 }).format(value);

export default function IndicatorManagement({ manager, consultantId }: { manager: boolean; consultantId: number | null }) {
  const today = new Date(); const [items, setItems] = useState<Indicator[]>([]); const [clients, setClients] = useState<Client[]>([]); const [editing, setEditing] = useState<Indicator | null>(null);
  const [clientId, setClientId] = useState(""); const [year, setYear] = useState(String(today.getFullYear())); const [month, setMonth] = useState(""); const [page, setPage] = useState(1); const [total, setTotal] = useState(0); const [pages, setPages] = useState(0);
  const [period1, setPeriod1] = useState(`${today.getFullYear()}-${String(Math.max(1, today.getMonth())).padStart(2, "0")}`); const [period2, setPeriod2] = useState(`${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`);
  const [comparison, setComparison] = useState<{ periodo1: Indicator; periodo2: Indicator; variacao: Record<string, number | null> } | null>(null);
  const [error, setError] = useState(""); const [message, setMessage] = useState(""); const [busy, setBusy] = useState(true);

  const load = useCallback(async () => {
    const query = new URLSearchParams({ pagina: String(page), tamanhoPagina: "25" }); if (clientId) query.set("clienteId", clientId); if (year) query.set("ano", year); if (month) query.set("mes", month);
    setBusy(true); setError("");
    try { const response = await fetch(`/api/indicadores?${query}`, { cache: "no-store" }); const data = await response.json(); if (!response.ok) throw new Error(data.mensagem || "Falha ao carregar indicadores."); setItems(data.items); setTotal(data.total); setPages(data.totalPages); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Falha ao carregar indicadores."); } finally { setBusy(false); }
  }, [clientId, year, month, page]);
  useEffect(() => { const timer = setTimeout(() => void load(), 0); return () => clearTimeout(timer); }, [load]);
  useEffect(() => { void (async () => {
    try {
      if (manager) { const r = await fetch("/api/gestao/clientes?pagina=1&tamanhoPagina=100&activo=true", { cache: "no-store" }); const data = await r.json(); if (!r.ok) throw new Error(); setClients(data.items || []); }
      else if (consultantId) { const r = await fetch(`/api/gestao/consultores/${consultantId}/clientes`, { cache: "no-store" }); const data = await r.json(); if (!r.ok) throw new Error(); setClients(data.map((c: { clienteId: number; codigo: string; nome: string }) => ({ id: c.clienteId, codigo: c.codigo, nome: c.nome }))); }
    } catch { setError("NÃ£o foi possÃ­vel carregar os clientes autorizados."); }
  })(); }, [manager, consultantId]);

  function bodyFrom(form: FormData, selectedClient: number) { return { clienteId: selectedClient, ano: Number(form.get("ano")), mes: Number(form.get("mes")), ...Object.fromEntries(fields.map((field) => [field, Number(form.get(field))])) }; }
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const form = new FormData(event.currentTarget); const targetClient = editing?.clienteId ?? Number(form.get("clienteId")); setBusy(true); setError(""); setMessage("");
    try { const response = await fetch(editing ? `/api/indicadores/${editing.id}` : "/api/indicadores", { method: editing ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(bodyFrom(form, targetClient)) }); const data = await response.json().catch(() => ({})); if (!response.ok) throw new Error(data.mensagem || "NÃ£o foi possÃ­vel guardar os indicadores."); setEditing(null); setMessage(editing ? "Indicadores actualizados." : "Indicadores registados."); await load(); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Falha ao guardar."); } finally { setBusy(false); }
  }
  async function importExcel(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const targetForm = event.currentTarget; const form = new FormData(targetForm); setBusy(true); setError(""); setMessage("");
    try { const response = await fetch("/api/indicadores/importar", { method: "POST", body: form }); const data = await response.json(); if (!response.ok) throw new Error([data.mensagem, ...(data.erros || [])].filter(Boolean).join(" ")); setMessage(`${data.importados} registo(s) importado(s) em ${data.moeda}.`); targetForm.reset(); await load(); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "ImportaÃ§Ã£o falhou."); } finally { setBusy(false); }
  }
  async function compare() {
    if (!clientId) { setError("Seleccione um cliente para comparar os perÃ­odos."); return; }
    const [year1, month1] = period1.split("-").map(Number); const [year2, month2] = period2.split("-").map(Number);
    const response = await fetch(`/api/indicadores/comparar?clienteId=${clientId}&ano1=${year1}&mes1=${month1}&ano2=${year2}&mes2=${month2}`, { cache: "no-store" }); const data = await response.json();
    if (!response.ok) { setError(data.mensagem || "NÃ£o foi possÃ­vel comparar os perÃ­odos."); setComparison(null); return; } setError(""); setComparison(data);
  }
  function newForm() { setEditing(null); }

  return <div className="indicator-management">
    <div className="indicator-toolbar"><Link className="small-action" href="/api/indicadores/modelo-importacao" prefetch={false} download>Descarregar modelo Excel</Link><form className="excel-import" onSubmit={importExcel}><label>Importar .xlsx<input type="file" name="ficheiro" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" required /></label><button className="auth-submit" disabled={busy}>Importar</button></form></div>
    <details className="staff-form" open={!!editing}><summary className="form-summary">{editing ? `Editar ${editing.cliente} Â· ${editing.mes}/${editing.ano}` : "Registar valores mensais"}</summary><form className="report-form" onSubmit={save} key={editing?.id ?? "new-indicator"}>
      {!editing && <label>Cliente<select name="clienteId" value={clientId} onChange={(event) => setClientId(event.target.value)} required><option value="">Seleccionar cliente</option>{clients.map((c) => <option key={c.id} value={c.id}>{c.codigo} Â· {c.nome}</option>)}</select></label>}
      <label>Ano<input type="number" name="ano" min={2000} max={2200} required defaultValue={editing?.ano ?? today.getFullYear()} /></label><label>MÃªs<input type="number" name="mes" min={1} max={12} required defaultValue={editing?.mes ?? today.getMonth() + 1} /></label>
      {fields.map((field) => <label key={field}>{labels[field]} ({field === "fluxoCaixa" ? "pode ser negativo" : "AOA"})<input type="number" name={field} step="0.01" min={field === "fluxoCaixa" ? undefined : 0} required defaultValue={editing?.[field] ?? 0} /></label>)}
      <div className="client-form-actions"><button className="auth-submit" disabled={busy}>{editing ? "Guardar alteraÃ§Ãµes" : "Registar perÃ­odo"}</button>{editing && <button type="button" className="workspace-logout" onClick={newForm}>Cancelar</button>}</div>
    </form></details>
    <div className="client-filters indicator-filters"><label>Cliente<select value={clientId} onChange={(e) => { setPage(1); setClientId(e.target.value); setComparison(null); }}><option value="">{manager ? "Todos os clientes" : "Seleccionar cliente"}</option>{clients.map((c) => <option key={c.id} value={c.id}>{c.codigo} Â· {c.nome}</option>)}</select></label><label>Ano<input type="number" value={year} onChange={(e) => { setPage(1); setYear(e.target.value); }} /></label><label>MÃªs<select value={month} onChange={(e) => { setPage(1); setMonth(e.target.value); }}><option value="">Todos</option>{Array.from({ length: 12 }, (_, i) => <option key={i + 1} value={i + 1}>{String(i + 1).padStart(2, "0")}</option>)}</select></label></div>
    {message && <p className="form-success" role="status">{message}</p>}{error && <p className="form-error" role="alert">{error}</p>}
    {busy && items.length === 0 && <SkeletonTable columns={8} rows={5} />}{!(busy && items.length === 0) && <div className="user-table-wrap"><table className="user-table"><thead><tr><th>Cliente Â· PerÃ­odo</th><th>Receitas</th><th>Custos / despesas</th><th>Resultado lÃ­quido</th><th>Margem</th><th>Liquidez</th><th>Endividamento</th><th>AcÃ§Ã£o</th></tr></thead><tbody>{items.map((i) => <tr key={i.id}><td><strong>{i.cliente}</strong><small>{String(i.mes).padStart(2, "0")}/{i.ano}</small></td><td>{money(i.receitas)}</td><td>{money(i.custos)} / {money(i.despesas)}</td><td>{money(i.resultadoLiquido)}</td><td>{i.margemLucroPercentagem == null ? "â€”" : `${i.margemLucroPercentagem}%`}</td><td>{i.liquidez ?? "â€”"}</td><td>{i.endividamentoPercentagem == null ? "â€”" : `${i.endividamentoPercentagem}%`}</td><td>{manager || consultantId ? <button className="small-action" onClick={() => setEditing(i)}>Editar</button> : null}</td></tr>)}{!busy && !items.length && <tr><td colSpan={8}>Sem indicadores para os filtros seleccionados.</td></tr>}</tbody></table></div>}
    <div className="pagination-bar"><span>{total} perÃ­odo(s) Â· PÃ¡gina {page} de {Math.max(pages, 1)}</span><div><button className="small-action" disabled={page <= 1 || busy} onClick={() => setPage((p) => p - 1)}>Anterior</button><button className="small-action" disabled={page >= pages || busy} onClick={() => setPage((p) => p + 1)}>Seguinte</button></div></div>
    <section className="comparison-panel"><h2>Comparar perÃ­odos</h2><div className="comparison-form"><label>PerÃ­odo 1<input type="month" value={period1} onChange={(e) => setPeriod1(e.target.value)} /></label><label>PerÃ­odo 2<input type="month" value={period2} onChange={(e) => setPeriod2(e.target.value)} /></label><button className="auth-submit" onClick={() => void compare()}>Comparar</button></div>{comparison && <div className="comparison-grid"><article><span>{comparison.periodo1.mes}/{comparison.periodo1.ano}</span><strong>Resultado: {money(comparison.periodo1.resultadoLiquido)}</strong><small>Receitas: {money(comparison.periodo1.receitas)}</small></article><article><span>{comparison.periodo2.mes}/{comparison.periodo2.ano}</span><strong>Resultado: {money(comparison.periodo2.resultadoLiquido)}</strong><small>Receitas: {money(comparison.periodo2.receitas)}</small></article><article><span>VariaÃ§Ã£o do resultado</span><strong>{money(comparison.variacao.resultadoLiquido || 0)}</strong><small>Margem: {comparison.variacao.margemLucroPercentagem == null ? "â€”" : `${comparison.variacao.margemLucroPercentagem} p.p.`}</small></article></div>}</section>
  </div>;
}



