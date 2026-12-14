"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { SkeletonTable } from "@/app/components/Skeleton";

type Consultant = { id: number; codigo: string; nome: string; email: string; telefone?: string | null; especialidade?: string | null; dataRegisto: string; activo: boolean; totalClientes: number; temConta: boolean };
type Client = { clienteId: number; codigo: string; nome: string; nif: string; provincia?: string | null; municipio?: string | null; dataAtribuicao: string; funcao?: string | null };
type ClientOption = { id: number; codigo: string; nome: string; activo: boolean };
type History = { id: number; tipoEvento: string; descricao: string; dataEvento: string };
type Account = { existe: boolean; email?: string | null; activo?: boolean | null };
type Panel = { consultant: Consultant; kind: "clientes" | "historico" | "conta"; clients?: Client[]; history?: History[]; account?: Account; options?: ClientOption[] };

export default function ConsultantManagement() {
  const [items, setItems] = useState<Consultant[]>([]); const [search, setSearch] = useState(""); const [speciality, setSpeciality] = useState(""); const [status, setStatus] = useState("");
  const [page, setPage] = useState(1); const [total, setTotal] = useState(0); const [pages, setPages] = useState(0); const [editing, setEditing] = useState<Consultant | null>(null);
  const [panel, setPanel] = useState<Panel | null>(null); const [accountFor, setAccountFor] = useState<Consultant | null>(null);
  const [busy, setBusy] = useState(true); const [error, setError] = useState(""); const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setBusy(true); setError(""); const query = new URLSearchParams({ pagina: String(page), tamanhoPagina: "10" });
    if (search.trim()) query.set("pesquisa", search.trim()); if (speciality.trim()) query.set("especialidade", speciality.trim()); if (status) query.set("activo", status);
    try { const response = await fetch(`/api/gestao/consultores?${query}`, { cache: "no-store" }); const data = await response.json(); if (!response.ok) throw new Error(data.mensagem || "NÃ£o foi possÃ­vel carregar os consultores."); setItems(data.items); setTotal(data.total); setPages(data.totalPages); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Erro ao carregar consultores."); } finally { setBusy(false); }
  }, [page, search, speciality, status]);
  useEffect(() => { const timer = setTimeout(() => { void load(); }, 200); return () => clearTimeout(timer); }, [load]);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const values = new FormData(event.currentTarget); setError(""); setMessage(""); setBusy(true);
    const body = Object.fromEntries(["nome", "email", "telefone", "especialidade"].map((key) => [key, String(values.get(key) || "").trim() || null]));
    try { const response = await fetch(editing ? `/api/gestao/consultores/${editing.id}` : "/api/gestao/consultores", { method: editing ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); const data = await response.json().catch(() => ({})); if (!response.ok) throw new Error(data.mensagem || data.erros?.join(" ") || "NÃ£o foi possÃ­vel guardar o consultor."); setEditing(null); setMessage(editing ? "Consultor actualizado." : "Consultor registado."); await load(); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Erro ao guardar."); } finally { setBusy(false); }
  }

  async function mutate(path: string, method: string, body?: unknown, success = "OperaÃ§Ã£o concluÃ­da.") {
    setError(""); setMessage(""); setBusy(true);
    try { const response = await fetch(path, { method, ...(body === undefined ? {} : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }) }); const data = await response.json().catch(() => ({})); if (!response.ok) throw new Error(data.mensagem || data.erros?.join(" ") || "OperaÃ§Ã£o recusada."); setMessage(success); await load(); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "OperaÃ§Ã£o falhou."); } finally { setBusy(false); }
  }

  async function openPanel(consultant: Consultant, kind: Panel["kind"]) {
    setError(""); setPanel(null);
    try {
      const response = await fetch(`/api/gestao/consultores/${consultant.id}/${kind}`, { cache: "no-store" }); const data = await response.json(); if (!response.ok) throw new Error(data.mensagem || "NÃ£o foi possÃ­vel carregar os detalhes.");
      if (kind === "clientes") {
        const clientsResponse = await fetch("/api/gestao/clientes?pagina=1&tamanhoPagina=100&activo=true", { cache: "no-store" }); const clientsData = await clientsResponse.json();
        if (!clientsResponse.ok) throw new Error(clientsData.mensagem || "NÃ£o foi possÃ­vel carregar a lista de clientes.");
        setPanel({ consultant, kind, clients: data, options: clientsData.items });
      } else setPanel(kind === "historico" ? { consultant, kind, history: data.items } : { consultant, kind, account: data });
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Erro ao carregar detalhes."); }
  }

  async function assign(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!panel || panel.kind !== "clientes") return; const form = new FormData(event.currentTarget); const clientId = String(form.get("clienteId"));
    await mutate(`/api/gestao/clientes/${clientId}/consultores/${panel.consultant.id}`, "POST", { funcao: form.get("funcao") }, "Cliente atribuÃ­do.");
    await openPanel(panel.consultant, "clientes");
  }

  async function createAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!accountFor) return; const form = new FormData(event.currentTarget);
    await mutate(`/api/gestao/consultores/${accountFor.id}/criar-conta`, "POST", { palavraPasseInicial: form.get("palavraPasseInicial") }, "Conta de consultor criada."); setAccountFor(null);
  }

  return <div className="consultant-management">
    <details className="staff-form" open={!!editing}><summary className="form-summary">{editing ? `Editar ${editing.codigo}` : "Registar consultor"}</summary><form className="client-form" onSubmit={save} key={editing?.id ?? "new-consultant"}>
      <label>Nome<input name="nome" required minLength={2} maxLength={150} defaultValue={editing?.nome || ""} /></label><label>Email<input name="email" type="email" required maxLength={150} defaultValue={editing?.email || ""} /></label><label>Telefone<input name="telefone" maxLength={30} defaultValue={editing?.telefone || ""} /></label><label>Especialidade<input name="especialidade" maxLength={100} defaultValue={editing?.especialidade || ""} /></label>
      <div className="client-form-actions"><button className="auth-submit" disabled={busy}>{busy ? "A guardarâ€¦" : editing ? "Guardar alteraÃ§Ãµes" : "Registar consultor"}</button>{editing && <button type="button" className="workspace-logout" onClick={() => setEditing(null)}>Cancelar</button>}</div>
    </form></details>

    <div className="client-filters"><label>Pesquisar<input value={search} onChange={(event) => { setPage(1); setSearch(event.target.value); }} placeholder="Nome, email ou cÃ³digo" /></label><label>Especialidade<input value={speciality} onChange={(event) => { setPage(1); setSpeciality(event.target.value); }} placeholder="Filtrar especialidade" /></label><label>Estado<select value={status} onChange={(event) => { setPage(1); setStatus(event.target.value); }}><option value="">Todos</option><option value="true">Activos</option><option value="false">Inactivos</option></select></label></div>
    {message && <p className="form-success" role="status">{message}</p>}{error && <p className="form-error" role="alert">{error}</p>}
    {busy && items.length === 0 && <SkeletonTable columns={6} rows={5} />}{!(busy && items.length === 0) && <div className="user-table-wrap"><table className="user-table"><thead><tr><th>Consultor</th><th>Especialidade</th><th>Clientes activos</th><th>Conta</th><th>Estado</th><th>AcÃ§Ãµes</th></tr></thead><tbody>
      {items.map((consultant) => <tr key={consultant.id}><td><strong>{consultant.codigo}</strong><small>{consultant.nome}</small><small>{consultant.email}</small></td><td>{consultant.especialidade || "â€”"}</td><td>{consultant.totalClientes}</td><td>{consultant.temConta ? "Criada" : "Por criar"}</td><td>{consultant.activo ? "Activo" : "Inactivo"}</td><td><div className="client-actions"><button className="small-action" onClick={() => { setEditing(consultant); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Editar</button><button className="small-action" onClick={() => window.confirm(`Confirma ${consultant.activo ? "desactivar" : "activar"} ${consultant.nome}?`) && void mutate(`/api/gestao/consultores/${consultant.id}/estado`, "PUT", { activo: !consultant.activo }, "Estado actualizado.")}>{consultant.activo ? "Desactivar" : "Activar"}</button><button className="small-action" onClick={() => void openPanel(consultant, "clientes")}>AtribuiÃ§Ãµes</button><button className="small-action" onClick={() => void openPanel(consultant, "historico")}>HistÃ³rico</button>{consultant.temConta ? <button className="small-action" onClick={() => void openPanel(consultant, "conta")}>Conta</button> : consultant.email ? <button className="small-action" onClick={() => setAccountFor(consultant)}>Criar acesso</button> : null}</div></td></tr>)}
      {!busy && !items.length && <tr><td colSpan={6}>Nenhum consultor encontrado.</td></tr>}
    </tbody></table></div>}
    <div className="pagination-bar"><span>{total} consultor(es) Â· PÃ¡gina {page} de {Math.max(pages, 1)}</span><div><button className="small-action" disabled={page <= 1 || busy} onClick={() => setPage((value) => Math.max(1, value - 1))}>Anterior</button><button className="small-action" disabled={page >= pages || busy} onClick={() => setPage((value) => value + 1)}>Seguinte</button></div></div>{busy && <p className="loading-note">A processarâ€¦</p>}

    {accountFor && <div className="modal-backdrop"><section className="workspace-card account-modal" role="dialog" aria-modal="true"><button className="modal-close" onClick={() => setAccountFor(null)} aria-label="Fechar">Ã—</button><p className="eyebrow">ACESSO DO CONSULTOR</p><h2>Criar conta para {accountFor.nome}</h2><form className="auth-form" onSubmit={createAccount}><label>Palavra-passe inicial<input name="palavraPasseInicial" type="password" required minLength={10} /></label><small>Use pelo menos 10 caracteres, incluindo maiÃºscula, minÃºscula, nÃºmero e sÃ­mbolo.</small><button className="auth-submit" disabled={busy}>Criar conta</button></form></section></div>}

    {panel && <section className="client-detail-panel"><div className="panel-title"><h2>{panel.kind === "clientes" ? `Clientes de ${panel.consultant.nome}` : panel.kind === "historico" ? `HistÃ³rico de ${panel.consultant.nome}` : `Conta de ${panel.consultant.nome}`}</h2><button className="small-action" onClick={() => setPanel(null)}>Fechar</button></div>
      {panel.kind === "clientes" && <><form className="assignment-form" onSubmit={assign}><label>Cliente<select name="clienteId" required><option value="">Seleccionar cliente</option>{panel.options?.filter((option) => !panel.clients?.some((item) => item.clienteId === option.id)).map((option) => <option key={option.id} value={option.id}>{option.codigo} Â· {option.nome}</option>)}</select></label><label>FunÃ§Ã£o<input name="funcao" maxLength={100} placeholder="Ex.: Consultor responsÃ¡vel" /></label><button className="auth-submit">Atribuir cliente</button></form>{panel.clients?.map((client) => <article className="detail-row assignment-row" key={client.clienteId}><div><strong>{client.codigo} Â· {client.nome}</strong><span>NIF {client.nif} Â· {client.funcao || "AtribuÃ­do"}</span></div><button className="small-action" onClick={() => window.confirm(`Remover a atribuiÃ§Ã£o de ${client.nome}?`) && void mutate(`/api/gestao/clientes/${client.clienteId}/consultores/${panel.consultant.id}`, "DELETE", undefined, "AtribuiÃ§Ã£o removida.").then(() => openPanel(panel.consultant, "clientes"))}>Remover</button></article>)}{!panel.clients?.length && <p>Sem clientes atribuÃ­dos.</p>}</>}
      {panel.kind === "historico" && (panel.history?.length ? panel.history.map((event) => <article className="detail-row" key={event.id}><strong>{event.tipoEvento}</strong><span>{event.descricao}</span><small>{new Date(event.dataEvento).toLocaleString("pt-PT")}</small></article>) : <p>Sem eventos registados.</p>)}
      {panel.kind === "conta" && (panel.account?.existe ? <article className="detail-row"><strong>Estado: {panel.account.activo ? "Activa" : "Inactiva"}</strong><span>{panel.account.email}</span></article> : <p>Sem conta associada.</p>)}
    </section>}
  </div>;
}



