"use client";

import { useEffect, useState } from "react";
import { SkeletonMyClients } from "@/app/components/Skeleton";

type AssignedClient = { clienteId: number; codigo: string; nome: string; nif: string; provincia?: string | null; municipio?: string | null; dataAtribuicao: string; funcao?: string | null };

export default function MyClients({ consultantId }: { consultantId: number }) {
  const [items, setItems] = useState<AssignedClient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    void fetch(`/api/gestao/consultores/${consultantId}/clientes`, { cache: "no-store" }).then(async (response) => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.mensagem || "Não foi possível carregar os clientes atribuídos.");
      if (active) setItems(Array.isArray(data) ? data : []);
    }).catch((reason: unknown) => { if (active) setError(reason instanceof Error ? reason.message : "Falha ao carregar clientes."); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [consultantId]);

  return <section className="my-clients-panel"><div className="my-clients-heading"><div><h2>Clientes atribuídos</h2><p>Lista devolvida pela API para a sua conta de consultor.</p></div><span>{items.length} {items.length === 1 ? "cliente" : "clientes"}</span></div>
    {loading && <SkeletonMyClients />}{error && <p className="form-error" role="alert">{error}</p>}
    {!loading && !error && items.length === 0 && <div className="dashboard-empty-state"><strong>Ainda não tem clientes atribuídos</strong><p>Contacte um Director ou Administrador para associar clientes à sua conta.</p></div>}
    {!loading && items.length > 0 && <div className="my-clients-grid">{items.map((client) => <article className="my-client-card" key={client.clienteId}><span className="my-client-code">{client.codigo}</span><h3>{client.nome}</h3><dl><div><dt>NIF</dt><dd>{client.nif}</dd></div>{client.provincia && <div><dt>Província</dt><dd>{client.provincia}</dd></div>}{client.municipio && <div><dt>Município</dt><dd>{client.municipio}</dd></div>}{client.funcao && <div><dt>Função</dt><dd>{client.funcao}</dd></div>}<div><dt>Atribuído em</dt><dd>{new Date(client.dataAtribuicao).toLocaleDateString("pt-PT")}</dd></div></dl></article>)}</div>}
  </section>;
}

