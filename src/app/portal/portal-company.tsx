"use client";

import { useEffect, useState } from "react";
import { SkeletonCompany } from "@/app/components/Skeleton";

type Company = { codigo: string; tipo: string; nome: string; nif: string; sectorActividade?: string | null; endereco?: string | null; provincia?: string | null; municipio?: string | null; email?: string | null; telefone?: string | null; pessoaContacto?: string | null; dataRegisto: string; activo: boolean };
export default function PortalCompany() {
  const [company, setCompany] = useState<Company | null>(null); const [error, setError] = useState("");
  useEffect(() => { void fetch("/api/portal/empresa", { cache: "no-store" }).then(async (response) => { const data = await response.json(); if (!response.ok) throw new Error(data.mensagem || "Não foi possível carregar os dados da empresa."); setCompany(data); }).catch((reason) => setError(reason instanceof Error ? reason.message : "Falha ao carregar os dados.")); }, []);
  if (error) return <p className="form-error" role="alert">{error}</p>;
  if (!company) return <SkeletonCompany />;
  const fields: [string, string | null | undefined][] = [["Código", company.codigo], ["Tipo", company.tipo], ["NIF", company.nif], ["Sector de actividade", company.sectorActividade], ["Endereço", company.endereco], ["Província", company.provincia], ["Município", company.municipio], ["Email", company.email], ["Telefone", company.telefone], ["Pessoa de contacto", company.pessoaContacto], ["Estado", company.activo ? "Activo" : "Inactivo"], ["Registada em", new Date(company.dataRegisto).toLocaleDateString("pt-PT")]];
  return <section className="portal-reports"><h2>{company.nome}</h2><p>Dados de identificação associados à sua conta. Para corrigir algum dado, contacte a equipa Orbisnex.</p><div className="portal-company-grid">{fields.map(([label, value]) => <article key={label}><small>{label}</small><strong>{value || "—"}</strong></article>)}</div></section>;
}
