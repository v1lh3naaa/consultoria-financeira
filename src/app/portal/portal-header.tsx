import Link from "next/link";
import PortalActions from "./portal-actions";

export default function PortalHeader({ staff = false }: { staff?: boolean }) {
  return <header className="workspace-header"><Link href="/" className="workspace-brand">ORBISNEX<span>Consultoria · Soluções · Resultados</span></Link><nav className="workspace-links" aria-label="Navegação do portal">
    {staff ? <><Link href="/gestao">Painel</Link><Link href="/gestao/documentos">Documentos</Link><Link href="/gestao/relatorios">Relatórios</Link><Link href="/gestao/indicadores">Indicadores</Link><Link href="/gestao/obrigacoes">Obrigações</Link><Link href="/gestao/notificacoes">Notificações</Link></> : <><Link href="/portal">Início</Link><Link href="/portal/empresa">Empresa</Link><Link href="/portal/relatorios">Relatórios</Link><Link href="/portal/indicadores">Indicadores</Link><Link href="/portal/graficos">Gráficos</Link><Link href="/portal/documentos">Documentos</Link><Link href="/portal/obrigacoes">Obrigações</Link><Link href="/portal/notificacoes">Notificações</Link><Link href="/portal/seguranca">Segurança</Link></>}
    <PortalActions />
  </nav></header>;
}
