"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { SkeletonTable } from "@/app/components/Skeleton";

type Client = {
  id: number; codigo: string; tipo: string; nome: string; nif: string;
  sectorActividade?: string | null; endereco?: string | null; provincia?: string | null;
  municipio?: string | null; email?: string | null; telefone?: string | null;
  pessoaContacto?: string | null; dataRegisto: string; activo: boolean; temConta: boolean;
};
type HistoryEvent = { id: number; tipoEvento: string; descricao: string; utilizadorId?: string | null; dataEvento: string };
type Consultant = { consultorId: number; codigo: string; nome: string; email: string; funcao?: string | null; dataAtribuicao: string };
type AccountInfo = { existe: boolean; id?: string | null; email?: string | null; activo?: boolean | null };
type PanelItem = HistoryEvent | Consultant | AccountInfo;

const roles = ["Empresa", "EmpresarioEmNomeIndividual"];

export default function ClientManagement() {
  const [items, setItems] = useState<Client[]>([]); const [search, setSearch] = useState(""); const [status, setStatus] = useState("");
  const [type, setType] = useState(""); const [page, setPage] = useState(1); const [total, setTotal] = useState(0); const [totalPages, setTotalPages] = useState(0);
  const [editing, setEditing] = useState<Client | null>(null); const [accountFor, setAccountFor] = useState<Client | null>(null);
  const [panel, setPanel] = useState<{ clientId: number; title: string; items: PanelItem[] } | null>(null);
  const [busy, setBusy] = useState(true); const [error, setError] = useState(""); const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setBusy(true); setError("");
    const query = new URLSearchParams({ pagina: String(page), tamanhoPagina: "10" });
    if (search.trim()) query.set("pesquisa", search.trim());
    if (status) query.set("activo", status);
    if (type) query.set("tipo", type);
    try {
      const response = await fetch(`/api/gestao/clientes?${query}`, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.mensagem || "NÃ£o foi possÃ­vel carregar os clientes.");
      setItems(data.items); setTotal(data.total); setTotalPages(data.totalPages);
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Erro ao carregar clientes."); }
    finally { setBusy(false); }
  }, [page, search, status, type]);

  useEffect(() => { const timer = setTimeout(() => { void load(); }, 200); return () => clearTimeout(timer); }, [load]);

  async function saveClient(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setMessage(""); const form = new FormData(event.currentTarget);
    const body = Object.fromEntries(["tipo", "nome", "nif", "sectorActividade", "endereco", "provincia", "municipio", "email", "telefone", "pessoaContacto"].map((key) => [key, String(form.get(key) || "").trim() || null]));
    setBusy(true);
    try {
      const response = await fetch(editing ? `/api/gestao/clientes/${editing.id}` : "/api/gestao/clientes", { method: editing ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.mensagem || data.erros?.join(" ") || "NÃ£o foi possÃ­vel guardar o cliente.");
      setMessage(editing ? "Dados do cliente actualizados." : "Cliente registado."); setEditing(null); await load();
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Erro ao guardar o cliente."); }
    finally { setBusy(false); }
  }

  async function changeStatus(client: Client) {
    const action = client.activo ? "desactivar" : "activar";
    if (!window.confirm(`Confirma ${action} o cliente ${client.nome}?`)) return;
    await mutate(`/api/gestao/clientes/${client.id}/estado`, "PUT", { activo: !client.activo }, "Estado do cliente actualizado.");
  }

  async function mutate(path: string, method: string, body?: unknown, success = "OperaÃ§Ã£o concluÃ­da.") {
    setError(""); setMessage(""); setBusy(true);
    try {
      const response = await fetch(path, { method, ...(body === undefined ? {} : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.mensagem || data.erros?.join(" ") || "A operaÃ§Ã£o foi recusada.");
      setMessage(success); await load();
    } catch (reason) { setError(reason instanceof Error ? reason.message : "A operaÃ§Ã£o falhou."); }
    finally { setBusy(false); }
  }

  async function showPanel(clientId: number, kind: "historico" | "consultores" | "conta") {
    setPanel(null); setError("");
    try {
      const response = await fetch(`/api/gestao/clientes/${clientId}/${kind}`, { cache: "no-store" }); const data = await response.json();
      if (!response.ok) throw new Error(data.mensagem || "NÃ£o foi possÃ­vel consultar os dados.");
      const rows: PanelItem[] = kind === "historico" ? data.items || [] : kind === "consultores" ? data : [data as AccountInfo];
      setPanel({ clientId, title: kind === "historico" ? "HistÃ³rico" : kind === "consultores" ? "Consultores atribuÃ­dos" : "Conta de acesso", items: Array.isArray(rows) ? rows : [rows] });
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Erro ao consultar o cliente."); }
  }

  async function createAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!accountFor) return; const form = new FormData(event.currentTarget);
    await mutate(`/api/gestao/clientes/${accountFor.id}/criar-conta`, "POST", { palavraPasseInicial: form.get("palavraPasseInicial") }, "Conta de acesso criada.");
    setAccountFor(null);
  }

  return <div className="client-management">
    <details className="staff-form" open={!!editing}><summary className="form-summary">{editing ? `Editar ${editing.codigo}` : "Registar cliente"}</summary>
      <form className="client-form" onSubmit={saveClient} key={editing?.id ?? "new-client"}>
        <label>Tipo<select name="tipo" defaultValue={editing?.tipo || roles[0]}>{roles.map((value) => <option key={value}>{value}</option>)}</select></label>
        <label>Nome / razÃ£o social<input name="nome" required minLength={2} maxLength={180} defaultValue={editing?.nome || ""} /></label>
        <label>NIF<input name="nif" required minLength={5} maxLength={30} defaultValue={editing?.nif || ""} /></label>
        <label>Sector de actividade<input name="sectorActividade" maxLength={120} defaultValue={editing?.sectorActividade || ""} /></label>
        <label>EndereÃ§o<input name="endereco" maxLength={250} defaultValue={editing?.endereco || ""} /></label>
        <label>ProvÃ­ncia<input name="provincia" maxLength={80} defaultValue={editing?.provincia || ""} /></label>
        <label>MunicÃ­pio<input name="municipio" maxLength={100} defaultValue={editing?.municipio || ""} /></label>
        <label>Email<input name="email" type="email" maxLength={150} defaultValue={editing?.email || ""} /></label>
        <label>Telefone<input name="telefone" maxLength={30} defaultValue={editing?.telefone || ""} /></label>
        <label>Pessoa de contacto<input name="pessoaContacto" maxLength={150} defaultValue={editing?.pessoaContacto || ""} /></label>
        <div className="client-form-actions"><button className="auth-submit" disabled={busy}>{busy ? "A guardarâ€¦" : editing ? "Guardar alteraÃ§Ãµes" : "Registar cliente"}</button>{editing && <button type="button" className="workspace-logout" onClick={() => setEditing(null)}>Cancelar ediÃ§Ã£o</button>}</div>
      </form>
    </details>

    <div className="client-filters"><label>Pesquisar<input value={search} onChange={(event) => { setPage(1); setSearch(event.target.value); }} placeholder="Nome, NIF, cÃ³digo ou email" /></label><label>Estado<select value={status} onChange={(event) => { setPage(1); setStatus(event.target.value); }}><option value="">Todos</option><option value="true">Activos</option><option value="false">Inactivos</option></select></label><label>Tipo<select value={type} onChange={(event) => { setPage(1); setType(event.target.value); }}><option value="">Todos</option>{roles.map((value) => <option key={value}>{value}</option>)}</select></label></div>
    {message && <p className="form-success" role="status">{message}</p>}{error && <p className="form-error" role="alert">{error}</p>}
    {busy && items.length === 0 && <SkeletonTable columns={6} rows={5} />}{!(busy && items.length === 0) && <div className="user-table-wrap"><table className="user-table"><thead><tr><th>CÃ³digo / cliente</th><th>NIF</th><th>Tipo</th><th>Conta</th><th>Estado</th><th>AcÃ§Ãµes</th></tr></thead><tbody>
      {items.map((client) => <tr key={client.id}><td><strong>{client.codigo}</strong><small>{client.nome}</small><small>{client.provincia || ""}{client.municipio ? ` Â· ${client.municipio}` : ""}</small></td><td>{client.nif}</td><td>{client.tipo === "EmpresarioEmNomeIndividual" ? "EmpresÃ¡rio em nome individual" : client.tipo}</td><td>{client.temConta ? "Criada" : "Por criar"}</td><td>{client.activo ? "Activo" : "Inactivo"}</td><td><div className="client-actions"><button className="small-action" onClick={() => { setEditing(client); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Editar</button><button className="small-action" onClick={() => void changeStatus(client)}>{client.activo ? "Desactivar" : "Activar"}</button><button className="small-action" onClick={() => void showPanel(client.id, "historico")}>HistÃ³rico</button><button className="small-action" onClick={() => void showPanel(client.id, "consultores")}>Consultores</button>{client.temConta ? <button className="small-action" onClick={() => void showPanel(client.id, "conta")}>Ver conta</button> : client.email ? <button className="small-action" onClick={() => setAccountFor(client)}>Criar acesso</button> : <button className="small-action" disabled title="Registe um email antes de criar o acesso">Sem email</button>}</div></td></tr>)}
      {!busy && items.length === 0 && <tr><td colSpan={6}>NÃ£o foram encontrados clientes.</td></tr>}
    </tbody></table></div>}
    <div className="pagination-bar"><span>{total} cliente(s) Â· PÃ¡gina {page} de {Math.max(totalPages, 1)}</span><div><button className="small-action" disabled={page <= 1 || busy} onClick={() => setPage((value) => Math.max(1, value - 1))}>Anterior</button><button className="small-action" disabled={page >= totalPages || busy} onClick={() => setPage((value) => value + 1)}>Seguinte</button></div></div>
    {busy && <p className="loading-note">A processarâ€¦</p>}
    {accountFor && <div className="modal-backdrop" role="presentation"><section className="workspace-card account-modal" role="dialog" aria-modal="true" aria-labelledby="account-title"><button className="modal-close" onClick={() => setAccountFor(null)} aria-label="Fechar">Ã—</button><p className="eyebrow">ACESSO DO CLIENTE</p><h2 id="account-title">Criar conta para {accountFor.nome}</h2><p>O email da conta serÃ¡ {accountFor.email || "o email associado ao cliente"}.</p><form className="auth-form" onSubmit={createAccount}><label>Palavra-passe inicial<input name="palavraPasseInicial" type="password" required minLength={10} autoComplete="new-password" /></label><small>Use pelo menos 10 caracteres, incluindo maiÃºscula, minÃºscula, nÃºmero e sÃ­mbolo. Comunique a palavra-passe inicial ao cliente por um canal seguro.</small><button className="auth-submit" disabled={busy}>{busy ? "A criarâ€¦" : "Criar conta"}</button></form></section></div>}
    {panel && <section className="client-detail-panel"><div className="panel-title"><h2>{panel.title}</h2><button className="small-action" onClick={() => setPanel(null)}>Fechar</button></div>{panel.items.length === 0 && <p>Sem registos.</p>}{panel.items.map((item, index) => { const key = "id" in item ? item.id : "consultorId" in item ? item.consultorId : index; return <article className="detail-row" key={key}>{"tipoEvento" in item ? <><strong>{item.tipoEvento}</strong><span>{item.descricao}</span><small>{new Date(item.dataEvento).toLocaleString("pt-PT")}</small></> : "consultorId" in item ? <><strong>{item.nome}</strong><span>{item.email}</span><small>{item.funcao || "Consultor"} Â· desde {new Date(item.dataAtribuicao).toLocaleDateString("pt-PT")}</small></> : item.existe ? <><strong>Conta activa: {item.activo ? "Sim" : "NÃ£o"}</strong><span>{item.email}</span></> : <strong>Sem conta de acesso</strong>}</article>; })}</section>}
  </div>;
}



