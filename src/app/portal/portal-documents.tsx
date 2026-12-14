"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SkeletonDocumentList } from "@/app/components/Skeleton";

type DocumentItem = { id: number; nomeOriginal: string; extensao: string; tamanhoBytes: number; classificacao: string; descricao?: string | null; dataPublicacao?: string | null; downloadUrl: string };
const size = (value: number) => value < 1024 * 1024 ? `${Math.ceil(value / 1024)} KB` : `${(value / 1024 / 1024).toFixed(1)} MB`;

export default function PortalDocuments() {
  const [items, setItems] = useState<DocumentItem[]>([]); const [error, setError] = useState(""); const [loading, setLoading] = useState(true);
  useEffect(() => { const timer = setTimeout(() => { void fetch("/api/documentos?pagina=1&tamanhoPagina=50", { cache: "no-store" }).then(async (response) => { const data = await response.json(); if (!response.ok) throw new Error(data.mensagem || "Falha ao carregar documentos."); setItems(data.items); }).catch((reason) => setError(reason instanceof Error ? reason.message : "Falha ao carregar documentos.")).finally(() => setLoading(false)); }, 0); return () => clearTimeout(timer); }, []);
  return <section className="portal-reports"><h2>Documentos publicados</h2>{loading && <SkeletonDocumentList rows={4} />}{error && <p className="form-error" role="alert">{error}</p>}{!loading && !items.length && !error && <p>Ainda não existem documentos autorizados para a sua empresa.</p>}{items.map((item) => <article className="document-row portal-document-row" key={item.id}><div className="document-main"><span className="document-extension">{item.extensao.replace(".", "").toUpperCase()}</span><div><strong>{item.nomeOriginal}</strong><small>{item.classificacao} · {size(item.tamanhoBytes)}</small><small>{item.dataPublicacao ? `Publicado em ${new Date(item.dataPublicacao).toLocaleDateString("pt-PT")}` : "Publicado"}</small></div></div><Link className="small-action" href={item.downloadUrl} prefetch={false}>Descarregar</Link></article>)}</section>;
}
