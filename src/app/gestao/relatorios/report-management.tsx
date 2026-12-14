"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { SkeletonTable } from "@/app/components/Skeleton";
import ReportCharts from "./report-charts";

type Report = { id: number; codigo: string; clienteId: number; cliente: string; titulo: string; descricao?: string | null; periodo: string; consultorId: number; consultor: string; dataCriacao: string; dataActualizacao: string; dataPublicacao?: string | null; estado: string; observacoes?: string | null };
type Option = { id: number; nome: string; codigo?: string };
const statuses = ["Rascunho", "EmPreparacao", "EmRevisao", "Publicado", "Arquivado"];
const labels: Record<string, string> = { Rascunho: "Rascunho", EmPreparacao: "Em preparaÃ§Ã£o", EmRevisao: "Em revisÃ£o", Publicado: "Publicado", Arquivado: "Arquivado" };

export default function ReportManagement({ manager, consultantId }: { manager: boolean; consultantId: number | null }) {
  const [reports, setReports] = useState<Report[]>([]); const [clients, setClients] = useState<Option[]>([]); const [consultants, setConsultants] = useState<Option[]>([]);
  const [search, setSearch] = useState(""); const [status, setStatus] = useState(""); const [page, setPage] = useState(1); const [total, setTotal] = useState(0); const [pages, setPages] = useState(0);
  const [editing, setEditing] = useState<Report | null>(null); const [selected, setSelected] = useState<Report | null>(null); const [chartReport, setChartReport] = useState<Report | null>(null); const [history, setHistory] = useState<{ id: number; tipoEvento: string; descricao: string; dataEvento: string }[]>([]);
  const [error, setError] = useState(""); const [message, setMessage] = useState(""); const [busy, setBusy] = useState(true);

  const load = useCallback(async () => {
    const q = new URLSearchParams({ pagina: String(page), tamanhoPagina: "15" }); if (search.trim()) q.set("pesquisa", search.trim()); if (status) q.set("estado", status);
    setBusy(true); setError("");
    try { const response = await fetch(`/api/relatorios?${q}`, { cache: "no-store" }); const data = await response.json(); if (!response.ok) throw new Error(data.mensagem || "Falha ao carregar relatÃ³rios."); setReports(data.items); setTotal(data.total); setPages(data.totalPages); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Falha ao carregar relatÃ³rios."); } finally { setBusy(false); }
  }, [page, search, status]);
  useEffect(() => { const timer = setTimeout(() => void load(), 180); return () => clearTimeout(timer); }, [load]);
  useEffect(() => { if (!manager) return; void Promise.all([
    fetch("/api/gestao/clientes?pagina=1&tamanhoPagina=100&activo=true", { cache: "no-store" }).then((r) => r.json()),
    fetch("/api/gestao/consultores?pagina=1&tamanhoPagina=100&activo=true", { cache: "no-store" }).then((r) => r.json()),
  ]).then(([c, s]) => { setClients(c.items || []); setConsultants(s.items || []); }).catch(() => setError("NÃ£o foi possÃ­vel carregar as listas de clientes e consultores.")); }, [manager]);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const values = new FormData(event.currentTarget); const body = Object.fromEntries(["titulo", "descricao", "periodo", "observacoes"].map((key) => [key, String(values.get(key) || "").trim() || null]));
    setBusy(true); setError(""); setMessage("");
    try {
      const response = await fetch(editing ? `/api/relatorios/${editing.id}` : "/api/relatorios", { method: editing ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing ? body : { ...body, clienteId: Number(values.get("clienteId")), consultorId: manager ? Number(values.get("consultorId")) : consultantId, estado: values.get("estado") }) });
      const result = await response.json().catch(() => ({})); if (!response.ok) throw new Error(result.mensagem || result.errors?.join(" ") || "NÃ£o foi possÃ­vel guardar o relatÃ³rio.");
      setEditing(null); setMessage(editing ? "RelatÃ³rio actualizado." : "RelatÃ³rio criado."); await load();
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Falha ao guardar."); } finally { setBusy(false); }
  }

  async function action(report: Report, actionName: string, verb = "POST") {
    setError(""); setMessage(""); setBusy(true);
    try { const response = await fetch(`/api/relatorios/${report.id}/${actionName}`, { method: verb }); const body = await response.json().catch(() => ({})); if (!response.ok) throw new Error(body.mensagem || "OperaÃ§Ã£o recusada."); setMessage("Estado do relatÃ³rio actualizado."); await load(); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "OperaÃ§Ã£o falhou."); } finally { setBusy(false); }
  }

  async function showHistory(report: Report) {
    setSelected(report); setHistory([]); const response = await fetch(`/api/relatorios/${report.id}/historico`, { cache: "no-store" }); const data = await response.json();
    if (response.ok) setHistory(data); else setError(data.mensagem || "NÃ£o foi possÃ­vel carregar o histÃ³rico.");
  }

  return <div className="report-management">
    <details className="staff-form" open={!!editing}><summary className="form-summary">{editing ? `Editar ${editing.codigo}` : "Criar relatÃ³rio"}</summary><form className="report-form" onSubmit={save} key={editing?.id ?? "new-report"}>
      {!editing && <><label>Cliente<select name="clienteId" required><option value="">Seleccionar cliente</option>{clients.map((c) => <option key={c.id} value={c.id}>{c.codigo} Â· {c.nome}</option>)}</select></label>{manager && <label>Consultor responsÃ¡vel<select name="consultorId" required><option value="">Seleccionar consultor</option>{consultants.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}</select></label>}</>}
      <label>TÃ­tulo<input name="titulo" required minLength={3} maxLength={180} defaultValue={editing?.titulo || ""} /></label><label>PerÃ­odo analisado<input name="periodo" required minLength={2} maxLength={50} placeholder="Ex.: Janeiroâ€“MarÃ§o 2026" defaultValue={editing?.periodo || ""} /></label>
      <label>DescriÃ§Ã£o<textarea name="descricao" maxLength={1000} defaultValue={editing?.descricao || ""} /></label><label>ObservaÃ§Ãµes<textarea name="observacoes" maxLength={2000} defaultValue={editing?.observacoes || ""} /></label>
      {!editing && <label>Estado inicial<select name="estado"><option value="Rascunho">Rascunho</option><option value="EmPreparacao">Em preparaÃ§Ã£o</option></select></label>}
      <div className="client-form-actions"><button className="auth-submit" disabled={busy}>{editing ? "Guardar alteraÃ§Ãµes" : "Criar relatÃ³rio"}</button>{editing && <button type="button" className="workspace-logout" onClick={() => setEditing(null)}>Cancelar</button>}</div>
    </form></details>
    <div className="client-filters"><label>Pesquisar<input value={search} onChange={(e) => { setPage(1); setSearch(e.target.value); }} placeholder="CÃ³digo, tÃ­tulo ou cliente" /></label><label>Estado<select value={status} onChange={(e) => { setPage(1); setStatus(e.target.value); }}><option value="">Todos</option>{statuses.map((s) => <option key={s} value={s}>{labels[s]}</option>)}</select></label></div>
    {message && <p className="form-success" role="status">{message}</p>}{error && <p className="form-error" role="alert">{error}</p>}
    {busy && reports.length === 0 && <SkeletonTable columns={6} rows={5} />}{!(busy && reports.length === 0) && <div className="user-table-wrap"><table className="user-table"><thead><tr><th>RelatÃ³rio</th><th>Cliente</th><th>Consultor</th><th>PerÃ­odo</th><th>Estado</th><th>AcÃ§Ãµes</th></tr></thead><tbody>{reports.map((r) => <tr key={r.id}><td><strong>{r.codigo}</strong><small>{r.titulo}</small></td><td>{r.cliente}</td><td>{r.consultor}</td><td>{r.periodo}</td><td>{labels[r.estado] || r.estado}</td><td><div className="client-actions"><button className="small-action" onClick={() => setChartReport(r)}>GrÃ¡ficos</button>{["Rascunho", "EmPreparacao"].includes(r.estado) && <button className="small-action" onClick={() => setEditing(r)}>Editar</button>}{["Rascunho", "EmPreparacao"].includes(r.estado) && <button className="small-action" onClick={() => void action(r, "submeter-revisao")}>Submeter</button>}{manager && r.estado === "EmRevisao" && <button className="small-action" onClick={() => void action(r, "publicar")}>Publicar</button>}{manager && r.estado !== "Arquivado" && <button className="small-action" onClick={() => window.confirm(`Arquivar ${r.codigo}?`) && void action(r, "arquivar")}>Arquivar</button>}{manager && <button className="small-action" onClick={() => void showHistory(r)}>HistÃ³rico</button>}</div></td></tr>)}{!busy && !reports.length && <tr><td colSpan={6}>Nenhum relatÃ³rio encontrado.</td></tr>}</tbody></table></div>}
    <div className="pagination-bar"><span>{total} relatÃ³rio(s) Â· PÃ¡gina {page} de {Math.max(pages, 1)}</span><div><button className="small-action" disabled={page <= 1 || busy} onClick={() => setPage((p) => p - 1)}>Anterior</button><button className="small-action" disabled={page >= pages || busy} onClick={() => setPage((p) => p + 1)}>Seguinte</button></div></div>
    {selected && <section className="client-detail-panel"><div className="panel-title"><h2>HistÃ³rico: {selected.codigo}</h2><button className="small-action" onClick={() => setSelected(null)}>Fechar</button></div>{history.length ? history.map((h) => <article className="detail-row" key={h.id}><strong>{h.tipoEvento}</strong><span>{h.descricao}</span><small>{new Date(h.dataEvento).toLocaleString("pt-PT")}</small></article>) : <p>Sem eventos registados.</p>}</section>}
    {chartReport && <section className="client-detail-panel"><div className="panel-title"><h2>{chartReport.codigo} Â· {chartReport.titulo}</h2><button className="small-action" onClick={() => setChartReport(null)}>Fechar</button></div><ReportCharts reportId={chartReport.id} editable={!['Publicado', 'Arquivado'].includes(chartReport.estado)} /></section>}
  </div>;
}



