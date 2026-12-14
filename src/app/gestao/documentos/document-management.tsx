"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";

type Client = { id: number; codigo: string; nome: string };
type Report = { id: number; clienteId: number; titulo: string; codigo: string };
type DocumentItem = { id: number; clienteId: number; cliente: string; relatorioFinanceiroId?: number | null; relatorio?: string | null; nomeOriginal: string; extensao: string; tamanhoBytes: number; classificacao: string; descricao?: string | null; estado: string; dataCarregamento: string; downloadUrl: string };
type AuditEntry = { id: number; accao: string; utilizadorId: string; enderecoIp?: string | null; dataEvento: string };
const size = (value: number) => value < 1024 * 1024 ? `${Math.ceil(value / 1024)} KB` : `${(value / 1024 / 1024).toFixed(1)} MB`;

export default function DocumentManagement({ manager, consultantId }: { manager: boolean; consultantId: number | null }) {
  const [clients, setClients] = useState<Client[]>([]); const [reports, setReports] = useState<Report[]>([]); const [items, setItems] = useState<DocumentItem[]>([]);
  const [clientId, setClientId] = useState(""); const [classification, setClassification] = useState(""); const [editing, setEditing] = useState<DocumentItem | null>(null);
  const [audit, setAudit] = useState<{ id: number; events: AuditEntry[] } | null>(null);
  const [busy, setBusy] = useState(false); const [error, setError] = useState(""); const [message, setMessage] = useState("");
  const load = useCallback(async () => {
    const query = new URLSearchParams({ pagina: "1", tamanhoPagina: "100" }); if (clientId) query.set("clienteId", clientId); if (classification.trim()) query.set("classificacao", classification.trim());
    try { const response = await fetch(`/api/documentos?${query}`, { cache: "no-store" }); const data = await response.json(); if (!response.ok) throw new Error(data.mensagem || "Falha ao carregar documentos."); setItems(data.items); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Falha ao carregar documentos."); }
  }, [clientId, classification]);
  useEffect(() => { const timer = setTimeout(() => void load(), 0); return () => clearTimeout(timer); }, [load]);
  useEffect(() => { void (async () => { try {
    if (manager) { const response = await fetch("/api/gestao/clientes?pagina=1&tamanhoPagina=100&activo=true", { cache: "no-store" }); const data = await response.json(); if (!response.ok) throw new Error(); setClients(data.items); }
    else if (consultantId) { const response = await fetch(`/api/gestao/consultores/${consultantId}/clientes`, { cache: "no-store" }); const data = await response.json(); if (!response.ok) throw new Error(); setClients(data.map((c: { clienteId: number; codigo: string; nome: string }) => ({ id: c.clienteId, codigo: c.codigo, nome: c.nome }))); }
    const reportResponse = await fetch("/api/relatorios?pagina=1&tamanhoPagina=100", { cache: "no-store" }); const reportData = await reportResponse.json(); if (reportResponse.ok) setReports(reportData.items || []);
  } catch { setError("Não foi possível carregar clientes e relatórios autorizados."); } })(); }, [manager, consultantId]);

  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const targetForm = event.currentTarget; const form = new FormData(targetForm); setBusy(true); setError(""); setMessage("");
    try { const response = await fetch("/api/documentos", { method: "POST", body: form }); const data = await response.json(); if (!response.ok) throw new Error(data.mensagem || "Falha no carregamento do documento."); setMessage("Documento carregado em rascunho. Publique-o quando estiver pronto para o cliente."); targetForm.reset(); await load(); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Falha no carregamento."); } finally { setBusy(false); }
  }
  async function action(item: DocumentItem, actionName: string) {
    setError(""); setMessage(""); const response = await fetch(`/api/documentos/${item.id}/${actionName}`, { method: "POST" }); const data = await response.json().catch(() => ({}));
    if (!response.ok) { setError(data.mensagem || "Operação recusada."); return; } setMessage("Estado do documento actualizado."); await load();
  }
  async function saveMetadata(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!editing) return; const form = new FormData(event.currentTarget); setBusy(true);
    try { const response = await fetch(`/api/documentos/${editing.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ classificacao: form.get("classificacao"), descricao: form.get("descricao"), relatorioFinanceiroId: form.get("relatorioId") ? Number(form.get("relatorioId")) : null }) }); const data = await response.json().catch(() => ({})); if (!response.ok) throw new Error(data.mensagem || "Falha ao actualizar metadados."); setEditing(null); await load(); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Falha ao actualizar."); } finally { setBusy(false); }
  }
  async function showAudit(item: DocumentItem) {
    const response = await fetch(`/api/documentos/${item.id}/historico`, { cache: "no-store" }); const data = await response.json();
    if (!response.ok) { setError(data.mensagem || "Não foi possível consultar auditoria."); return; }
    setAudit({ id: item.id, events: data });
  }
  const filteredReports = reports.filter((report) => !clientId || report.clienteId === Number(clientId));

  return <div className="document-management">
    <details className="staff-form" open><summary className="form-summary">Carregar documento</summary><form className="report-form" onSubmit={upload}>
      <label>Cliente<select name="ClienteId" required value={clientId} onChange={(e) => setClientId(e.target.value)}><option value="">Seleccionar cliente</option>{clients.map((c) => <option key={c.id} value={c.id}>{c.codigo} · {c.nome}</option>)}</select></label>
      <label>Relatório (opcional)<select name="RelatorioFinanceiroId"><option value="">Sem associação</option>{filteredReports.map((r) => <option key={r.id} value={r.id}>{r.codigo} · {r.titulo}</option>)}</select></label>
      <label>Classificação<input name="Classificacao" minLength={2} maxLength={100} required placeholder="Ex.: Demonstração financeira" /></label><label>Descrição<input name="Descricao" maxLength={1000} /></label>
      <label>Ficheiro (PDF, XLSX, DOCX, PPTX, CSV, TXT, PNG ou JPEG; máximo 15 MB)<input name="Ficheiro" type="file" accept=".pdf,.xlsx,.docx,.pptx,.csv,.txt,.png,.jpg,.jpeg" required /></label><div className="client-form-actions"><button className="auth-submit" disabled={busy}>{busy ? "A carregar…" : "Carregar em privado"}</button></div>
    </form></details>
    <div className="client-filters"><label>Cliente<select value={clientId} onChange={(e) => setClientId(e.target.value)}><option value="">Todos os clientes autorizados</option>{clients.map((c) => <option key={c.id} value={c.id}>{c.codigo} · {c.nome}</option>)}</select></label><label>Classificação<input value={classification} onChange={(e) => setClassification(e.target.value)} placeholder="Pesquisar classificação" /></label></div>
    {message && <p className="form-success" role="status">{message}</p>}{error && <p className="form-error" role="alert">{error}</p>}
    <div className="document-list">{items.map((item) => <article className="document-row" key={item.id}><div className="document-main"><span className="document-extension">{item.extensao.replace(".", "").toUpperCase()}</span><div><strong>{item.nomeOriginal}</strong><small>{item.cliente} · {item.classificacao} · {size(item.tamanhoBytes)}</small><small>{item.relatorio || "Sem relatório associado"} · {item.estado} · {new Date(item.dataCarregamento).toLocaleDateString("pt-PT")}</small></div></div><div className="client-actions"><Link className="small-action" href={item.downloadUrl} prefetch={false}>Descarregar</Link>{item.estado === "Rascunho" && <button className="small-action" onClick={() => setEditing(item)}>Editar</button>}{item.estado === "Rascunho" && <button className="small-action" onClick={() => void action(item, "publicar")}>Publicar</button>}{manager && item.estado !== "Arquivado" && <button className="small-action" onClick={() => window.confirm(`Arquivar ${item.nomeOriginal}?`) && void action(item, "arquivar")}>Arquivar</button>}<button className="small-action" onClick={() => void showAudit(item)}>Auditoria</button></div></article>)}{!items.length && <p>Não existem documentos para os filtros seleccionados.</p>}</div>
    {editing && <div className="modal-backdrop"><section className="workspace-card account-modal" role="dialog" aria-modal="true"><button className="modal-close" onClick={() => setEditing(null)} aria-label="Fechar">×</button><h2>Editar metadados</h2><form className="auth-form" onSubmit={saveMetadata}><label>Classificação<input name="classificacao" required maxLength={100} defaultValue={editing.classificacao} /></label><label>Descrição<input name="descricao" maxLength={1000} defaultValue={editing.descricao || ""} /></label><label>Relatório<select name="relatorioId" defaultValue={editing.relatorioFinanceiroId || ""}><option value="">Sem associação</option>{reports.filter((r) => r.clienteId === editing.clienteId).map((r) => <option key={r.id} value={r.id}>{r.codigo} · {r.titulo}</option>)}</select></label><button className="auth-submit" disabled={busy}>Guardar</button></form></section></div>}
    {audit && <div className="modal-backdrop"><section className="workspace-card account-modal document-audit-modal" role="dialog" aria-modal="true"><button className="modal-close" onClick={() => setAudit(null)} aria-label="Fechar">×</button><p className="eyebrow">AUDITORIA DO DOCUMENTO #{audit.id}</p><h2>Actividade</h2>{audit.events.map((event) => <article className="detail-row" key={event.id}><strong>{event.accao}</strong><span>{event.utilizadorId}</span><small>{new Date(event.dataEvento).toLocaleString("pt-PT")} · {event.enderecoIp || "IP indisponível"}</small></article>)}</section></div>}
  </div>;
}
