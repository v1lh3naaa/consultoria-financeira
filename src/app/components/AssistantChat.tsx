
"use client";

import { useState } from "react";

export default function AssistantChat() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="assistant-widget">
      {isOpen && (
        <section
          className="assistant-window"
          aria-label="Assistente Financeira"
        >
          <header className="assistant-header">
            <div className="assistant-profile">
              <div className="assistant-avatar">
                <span>CF</span>
              </div>

              <div className="assistant-identity">
                <h3>Assistente Financeira</h3>
                <span>
                  <i className="assistant-status-dot" />
                  Atendimento em preparação
                </span>
              </div>
            </div>

            <button
              type="button"
              className="assistant-close"
              onClick={() => setIsOpen(false)}
              aria-label="Fechar assistente"
            >
              ×
            </button>
          </header>

          <div className="assistant-messages">
            <div className="assistant-welcome">
              <span className="assistant-greeting">Olá! 👋</span>

              <h4>Como podemos ajudar a sua empresa?</h4>

              <p>
                Sou a Assistente Financeira. Estou aqui para
                ajudar a conhecer os nossos serviços e esclarecer
                dúvidas sobre consultoria financeira.
              </p>

              <div className="assistant-notice">
                <span className="assistant-notice-icon">i</span>
                <p>
                  O atendimento inteligente estará disponível
                  em breve. Estamos a preparar esta funcionalidade
                  para oferecer respostas úteis e fiáveis.
                </p>
              </div>
            </div>
          </div>

          <div className="assistant-input-area">
            <input
              type="text"
              placeholder="Assistente disponível em breve..."
              disabled
              aria-label="Mensagem para a assistente"
            />

            <button
              type="button"
              disabled
              aria-label="Enviar mensagem"
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
            </button>
          </div>

          <footer className="assistant-footer">
            Consultoria Financeira · Angola
          </footer>
        </section>
      )}

      <button
        type="button"
        className={`assistant-toggle ${isOpen ? "is-open" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={
          isOpen
            ? "Fechar Assistente Financeira"
            : "Abrir Assistente Financeira"
        }
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <span className="assistant-toggle-close">×</span>
        ) : (
          <svg
            viewBox="0 0 24 24"
            width="27"
            height="27"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
          </svg>
        )}
      </button>
    </div>
  );
}
