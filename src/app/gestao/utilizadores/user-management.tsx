"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { SkeletonTable } from "@/app/components/Skeleton";

type User = { id: string; nomeCompleto: string; email: string; activo: boolean; perfis: string[]; clienteId: number | null; consultorId: number | null };
const roleOptions = ["Administrador", "Director", "Consultor", "Cliente"];

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>([]); const [search, setSearch] = useState(""); const [message, setMessage] = useState(""); const [error, setError] = useState(""); const [busy, setBusy] = useState(true);
  const load = useCallback(async () => { setBusy(true); try { const response = await fetch(`/api/admin/utilizadores?search=${encodeURIComponent(search)}`, { cache: "no-store" }); const data = await response.json(); if (!response.ok) throw new Error(data.mensagem || "NÃ£o foi possÃ­vel carregar as contas."); setUsers(data.items || []); setError(""); } catch (e) { setError(e instanceof Error ? e.message : "Erro ao carregar."); } finally { setBusy(false); } }, [search]);
  useEffect(() => { const timer = setTimeout(() => { void load(); }, 250); return () => clearTimeout(timer); }, [load]);
  async function update(path: string, body: unknown) { setMessage(""); setError(""); const response = await fetch(path, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); const data = await response.json().catch(() => ({})); if (!response.ok) { setError(data.mensagem || "A alteraÃ§Ã£o foi recusada."); return; } setMessage("AlteraÃ§Ã£o guardada."); await load(); }
  async function create(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setError(""); setMessage(""); const form = new FormData(event.currentTarget); const response = await fetch("/api/admin/utilizadores", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ nomeCompleto: form.get("nomeCompleto"), email: form.get("email"), palavraPasse: form.get("palavraPasse"), perfil: form.get("perfil") }) }); const data = await response.json().catch(() => ({})); if (!response.ok) setError(data.mensagem || data.erros?.join(" ") || "NÃ£o foi possÃ­vel criar a conta."); else { setMessage("Conta criada."); event.currentTarget.reset(); await load(); } }
  return <div className="user-management"><form className="staff-form" onSubmit={create}><h2>Criar conta de gestÃ£o</h2><p>Para clientes e consultores, crie a conta a partir do registo da entidade para manter a associaÃ§Ã£o correcta.</p><div className="staff-fields"><label>Nome completo<input name="nomeCompleto" required maxLength={150} /></label><label>Email<input name="email" type="email" required maxLength={256} /></label><label>Palavra-passe inicial<input name="palavraPasse" type="password" required minLength={10} /></label><label>Perfil<select name="perfil"><option>Director</option><option>Administrador</option></select></label></div><button className="auth-submit" disabled={busy}>Criar conta</button></form>
    <div className="user-list-heading"><h2>Contas existentes</h2><label className="search-label">Pesquisar<input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Nome ou email" /></label></div>
    {message && <p className="form-success" role="status">{message}</p>}{error && <p className="form-error" role="alert">{error}</p>}{busy && <p>A carregar utilizadoresâ€¦</p>}
    {busy && users.length === 0 && <SkeletonTable columns={4} rows={5} />}{!(busy && users.length === 0) && <div className="user-table-wrap"><table className="user-table"><thead><tr><th>Utilizador</th><th>Perfis</th><th>Estado</th><th>AcÃ§Ãµes</th></tr></thead><tbody>{users.map((user) => <UserRow key={`${user.id}-${user.perfis.join(",")}`} user={user} onUpdate={update} />)}{!busy && users.length === 0 && <tr><td colSpan={4}>Sem resultados.</td></tr>}</tbody></table></div>}
  </div>;
}

function UserRow({ user, onUpdate }: { user: User; onUpdate: (path: string, body: unknown) => Promise<void> }) {
  const [roles, setRoles] = useState(user.perfis);
  return <tr><td><strong>{user.nomeCompleto}</strong><small>{user.email}</small></td><td><div className="role-checks">{roleOptions.map((role) => <label key={role}><input type="checkbox" checked={roles.includes(role)} onChange={(e) => setRoles((old) => e.target.checked ? [...old, role] : old.filter((item) => item !== role))} />{role}</label>)}</div><button className="small-action" onClick={() => void onUpdate(`/api/admin/utilizadores/${user.id}/perfis`, { perfis: roles })}>Guardar perfis</button></td><td>{user.activo ? "Activa" : "Inactiva"}</td><td><button className="small-action" onClick={() => void onUpdate(`/api/admin/utilizadores/${user.id}/estado`, { activo: !user.activo })}>{user.activo ? "Desactivar" : "Activar"}</button></td></tr>;
}



