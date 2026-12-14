"use client";

import { useEffect, useState } from "react";
import { SkeletonObligationList } from "@/app/components/Skeleton";
type Item = { id: number; titulo: string; classificacao: string; descricao?: string | null; dataLimite: string; estado: string; vencida: boolean; observacoes?: string | null };
const labels: Record<string, string> = { Pendente: "Pendente", EmCurso: "Em curso", Concluida: "Concluída", Dispensada: "Dispensada" };
export default function PortalObligations() {
  const [items, setItems] = useState<Item[]>([]); const [error, setError] = useState(""); const [loading, setLoading] = useState(true);
  useEffect(() => { void fetch("/api/obrigacoes-fiscais?pagina=1&tamanhoPagina=50", { cache: "no-store" }).then(async (response) => { const data = await response.json(); if (!response.ok) throw new Error(data.mensagem || "Não foi possível carregar obrigações."); setItems(data.items || []); }).catch((reason) => setError(reason instanceof Error ? reason.message : "Falha ao carregar obrigações.")).finally(() => setLoading(false)); }, []);
  return <section className="portal-reports"><h2>Obrigações registadas</h2><p>As datas são definidas e confirmadas pela equipa responsável. Contacte o seu consultor se tiver dúvidas sobre uma obrigação.</p>{loading && <SkeletonObligationList rows={3} />}{error && <p className="form-error" role="alert">{error}</p>}{!loading && !items.length && !error && <p>Não existem obrigações registadas para a sua empresa.</p>}{items.map((item) => <article className="obligation-portal-card" key={item.id}><header><div><strong>{item.titulo}</strong><small>{item.classificacao}</small></div><span className={item.vencida ? "obligation-overdue" : ""}>{item.vencida ? "Vencida" : labels[item.estado] || item.estado}</span></header><p>Data limite: <strong>{new Date(`${item.dataLimite}T00:00:00`).toLocaleDateString("pt-PT")}</strong></p>{item.descricao && <p>{item.descricao}</p>}{item.observacoes && <small>{item.observacoes}</small>}</article>)}</section>;
}
