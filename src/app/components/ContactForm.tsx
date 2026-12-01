
"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"success" | "error" | "">("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setMessage("");
    setStatus("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const dados = {
      nome: formData.get("nome"),
      empresa: formData.get("empresa"),
      email: formData.get("email"),
      telefone: formData.get("telefone"),
      servico: formData.get("servico"),
      mensagem: formData.get("mensagem"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dados),
      });

      const resultado = await response.json();

      if (!response.ok) {
        throw new Error(
          resultado.error || "Não foi possível enviar o pedido."
        );
      }

      setStatus("success");
      setMessage(
        "O seu pedido foi enviado com sucesso! Entraremos em contacto brevemente."
      );

      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Ocorreu um erro. Tente novamente."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>

      <div
  aria-hidden="true"
  style={{
    position: "absolute",
    width: "1px",
    height: "1px",
    padding: 0,
    margin: "-1px",
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    border: 0,
  }}
>
  <label htmlFor="website">Não preencher este campo</label>
  <input
    id="website"
    name="website"
    type="text"
    tabIndex={-1}
    autoComplete="off"
  />
</div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="nome">Nome completo</label>
          <input
            id="nome"
            name="nome"
            type="text"
            placeholder="O seu nome"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="empresa">Empresa</label>
          <input
            id="empresa"
            name="empresa"
            type="text"
            placeholder="Nome da empresa"
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="exemplo@email.com"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="telefone">Telefone</label>
          <input
            id="telefone"
            name="telefone"
            type="tel"
            placeholder="+244 900 000 000"
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="servico">Serviço pretendido</label>
        <select
          id="servico"
          name="servico"
          required
          defaultValue=""
        >
          <option value="" disabled>
            Seleccione um serviço
          </option>
          <option>Consultoria Financeira</option>
          <option>Planeamento Financeiro</option>
          <option>Análise de Custos</option>
          <option>Estudos de Viabilidade</option>
          <option>Consultoria Fiscal</option>
          <option>Diagnóstico Financeiro</option>
          <option>Outro serviço</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="mensagem">Como podemos ajudar?</label>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={5}
          placeholder="Descreva brevemente a necessidade da sua empresa..."
          required
        />
      </div>

      <button
        type="submit"
        className="contact-submit"
        disabled={loading}
      >
        {loading ? "A enviar..." : "Enviar pedido"}
        {!loading && <span>→</span>}
      </button>

      {message && (
        <p
          className="form-feedback"
          role="status"
          aria-live="polite"
          data-status={status}
        >
          {message}
        </p>
      )}

      <p className="form-privacy">
        Os seus dados serão tratados de forma confidencial.
      </p>
    </form>
  );
}
