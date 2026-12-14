"use client";

import { FormEvent, useState } from "react";
import BrandLogo from "./BrandLogo";

type ChatMessage = { role: "user" | "assistant"; content: string; source?: string };
const suggestions = ["Como avalio se a minha empresa consegue suportar um empréstimo?", "Que factores alteram o fluxo de caixa?", "Como comparo a margem de lucro entre períodos?"];

export default function AssistantChat() {
  const [isOpen, setIsOpen] = useState(false); const [messages, setMessages] = useState<ChatMessage[]>([]); const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false); const [error, setError] = useState(""); const [appointment, setAppointment] = useState(false); const [appointmentSent, setAppointmentSent] = useState(false);
  async function sendText(text: string) {
    const clean = text.trim(); if (!clean || busy) return;
    const prior = messages; setMessages((current) => [...current, { role: "user", content: clean }]); setDraft(""); setError(""); setBusy(true);
    if (/agend|marcar reuni|reuni[aã]o|falar com.*consultor/i.test(clean)) setAppointment(true);
    try {
      const response = await fetch("/api/assistente/mensagem", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mensagem: clean, historico: prior.slice(-8).map(({ role, content }) => ({ papel: role, conteudo: content })) }) });
      const data = await response.json(); if (!response.ok) throw new Error(data.mensagem || "Não foi possível enviar a pergunta.");
      setMessages((current) => [...current, { role: "assistant", content: data.mensagem, source: data.origem }]);
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Assistente temporariamente indisponível."); }
    finally { setBusy(false); }
  }
  async function send(event: FormEvent<HTMLFormElement>) { event.preventDefault(); await sendText(draft); }
  async function sendAppointment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const form = new FormData(event.currentTarget); setBusy(true); setError("");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ nome: form.get("nome"), empresa: form.get("empresa"), email: form.get("email"), telefone: form.get("telefone"), servico: "Pedido de agendamento com consultor", mensagem: `Disponibilidade indicada: ${form.get("disponibilidade")}. ${form.get("mensagem")}`, website: "" }) });
      const result = await response.json(); if (!response.ok) throw new Error(result.error || "Não foi possível enviar o pedido de agendamento.");
      setAppointmentSent(true); setMessages((current) => [...current, { role: "assistant", content: "O seu pedido foi enviado. A equipa Orbisnex irá contactar os dados indicados." }]);
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Falha ao enviar o pedido."); }
    finally { setBusy(false); }
  }
  function newConversation() { setMessages([]); setDraft(""); setError(""); setAppointment(false); setAppointmentSent(false); }

  return <div className="assistant-widget">
    {isOpen && <section className="assistant-window" aria-label="Assistente Financeira"><header className="assistant-header"><div className="assistant-profile"><div className="assistant-avatar"><BrandLogo orientation="symbol" className="assistant-avatar-logo" /></div><div className="assistant-identity"><h3>Assistente Financeira</h3><span><i className="assistant-status-dot" />{busy ? "A responder…" : "Sujeita a disponibilidade"}</span></div></div><button type="button" className="assistant-new-chat" onClick={newConversation} disabled={busy} aria-label="Iniciar nova conversa">Nova conversa</button><button type="button" className="assistant-close" onClick={() => setIsOpen(false)} aria-label="Fechar assistente">×</button></header>
      <div className="assistant-messages" aria-live="polite"><div className="assistant-welcome"><span className="assistant-greeting">Olá!</span><h4>Como podemos ajudar?</h4><p>Posso conversar sobre finanças pessoais e empresariais, explicar conceitos e ajudar a analisar cálculos.</p><div className="assistant-notice"><span className="assistant-notice-icon">i</span><p>Não tenho acesso a dados privados da sua empresa. Evite inserir dados pessoais ou financeiros identificáveis. As respostas usam uma base local de conhecimento financeiro aprovada; os cálculos são feitos apenas com os valores fornecidos nesta conversa.</p></div>{messages.length === 0 && <div className="assistant-suggestions">{suggestions.map((question) => <button key={question} type="button" onClick={() => void sendText(question)} disabled={busy}>{question}</button>)}</div>}</div>{messages.map((message, index) => <article className={`assistant-message assistant-message-${message.role}`} key={`${message.role}-${index}`}><p>{message.content}</p>{message.source === "conhecimento" && <small>Conteúdo financeiro aprovado</small>}{message.source === "calculo" && <small>Cálculo com os valores indicados</small>}{message.source === "clarificacao" && <small>Preciso de mais contexto</small>}{message.source === "recusa" && <small>Âmbito financeiro</small>}</article>)}{busy && <p className="assistant-thinking" role="status">A analisar a pergunta…</p>}{error && <p className="form-error" role="alert">{error}</p>}{appointment && !appointmentSent && <form className="assistant-booking" onSubmit={sendAppointment}><strong>Pedir contacto de um consultor</strong><label>Nome<input name="nome" required maxLength={120} /></label><label>Empresa<input name="empresa" maxLength={150} /></label><label>Email<input name="email" type="email" required maxLength={254} /></label><label>Telefone<input name="telefone" type="tel" required maxLength={40} /></label><label>Disponibilidade preferida<input name="disponibilidade" required maxLength={120} placeholder="Ex.: manhã, dias úteis" /></label><label>Assunto<textarea name="mensagem" required maxLength={1000} /></label><button className="auth-submit" disabled={busy}>Enviar pedido</button></form>}</div>
      {!appointmentSent && <form className="assistant-input-area" onSubmit={send}><input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Escreva uma pergunta…" maxLength={1200} aria-label="Mensagem para a assistente" disabled={busy} /><button type="submit" disabled={busy || !draft.trim()} aria-label="Enviar mensagem"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg></button></form>}<footer className="assistant-footer">Orbisnex · Angola</footer></section>}
    <button type="button" className={`assistant-toggle ${isOpen ? "is-open" : ""}`} onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? "Fechar Assistente Financeira" : "Abrir Assistente Financeira"} aria-expanded={isOpen}>{isOpen ? <span className="assistant-toggle-close">×</span> : <svg viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" /></svg>}</button>
  </div>;
}
