"use client";

import { useEffect, useState } from "react";
import { SkeletonSettingsGrid } from "@/app/components/Skeleton";
type Settings = { ambiente: string; fornecedorBaseDados: string; armazenamentoPrivadoConfigurado: boolean; emailConfigurado: boolean; assistenteIaConfigurada: boolean; intervaloLembretesMinutos: number; diasLembreteFiscal: number[] };
const yesNo = (value: boolean) => value ? "Configurado" : "Por configurar";
export default function SystemSettings() {
  const [data, setData] = useState<Settings | null>(null); const [error, setError] = useState("");
  useEffect(() => { void fetch("/api/admin/configuracoes", { cache: "no-store" }).then(async (response) => { const body = await response.json(); if (!response.ok) throw new Error(body.mensagem || "Falha ao consultar configurações."); setData(body); }).catch((reason) => setError(reason instanceof Error ? reason.message : "Falha ao consultar configurações.")); }, []);
  if (error) return <p className="form-error" role="alert">{error}</p>;
  if (!data) return <SkeletonSettingsGrid cards={7} />;
  const settings: [string, string][] = [["Ambiente", data.ambiente], ["Fornecedor de base de dados", data.fornecedorBaseDados], ["Armazenamento privado", yesNo(data.armazenamentoPrivadoConfigurado)], ["Email Resend", yesNo(data.emailConfigurado)], ["Assistente Financeira", yesNo(data.assistenteIaConfigurada)], ["Intervalo de lembretes", `${data.intervaloLembretesMinutos} minutos`], ["Antecedências fiscais", data.diasLembreteFiscal.map((day) => `${day} dia(s)`).join(", ") || "Desactivadas"]];
  return <div className="system-settings"><p>Esta página apresenta apenas estados e opções operacionais não secretas. Segredos e ligações não são devolvidos.</p><div className="portal-company-grid">{settings.map(([label, value]) => <article key={label}><small>{label}</small><strong>{value}</strong></article>)}</div><p className="workspace-note">Para alterar configurações, use as variáveis do ambiente ou User Secrets no backend e reinicie o serviço.</p></div>;
}
