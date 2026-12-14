import type { CSSProperties } from "react";

type BlockProps = { className?: string; style?: CSSProperties };
export function Skeleton({ className = "", style }: BlockProps) {
  return <span aria-hidden="true" className={`ui-skeleton ${className}`} style={style} />;
}

export function SkeletonDashboard() {
  return <section className="skeleton-page" role="status" aria-label="A carregar conteúdo">
    <Skeleton className="skeleton-title" /><Skeleton className="skeleton-copy" />
    <div className="skeleton-card-grid">{Array.from({ length: 4 }, (_, index) => <div className="skeleton-panel" key={index}><Skeleton className="skeleton-short" /><Skeleton className="skeleton-metric" /></div>)}</div>
    <div className="skeleton-panel skeleton-chart"><Skeleton className="skeleton-title" /><Skeleton className="skeleton-chart-area" /></div>
    <span className="skeleton-sr">A carregar…</span>
  </section>;
}

export function SkeletonMetricGrid({ count = 6 }: { count?: number }) {
  return <div className="portal-summary-grid skeleton-metric-grid" role="status" aria-label="A carregar indicadores">{Array.from({ length: count }, (_, index) => <div className="skeleton-metric-card" key={index}><Skeleton className="skeleton-copy" /><Skeleton className="skeleton-metric" /></div>)}<span className="skeleton-sr">A carregar indicadores…</span></div>;
}

export function SkeletonReportList({ rows = 4 }: { rows?: number }) {
  return <div className="skeleton-report-list" role="status" aria-label="A carregar relatórios">{Array.from({ length: rows }, (_, index) => <div className="skeleton-report-card" key={index}><div><Skeleton className="skeleton-copy" /><Skeleton className="skeleton-short" /></div><Skeleton className="skeleton-action" /></div>)}<span className="skeleton-sr">A carregar relatórios…</span></div>;
}

export function SkeletonIndicatorCards({ cards = 2 }: { cards?: number }) {
  return <div className="skeleton-indicator-list" role="status" aria-label="A carregar indicadores">{Array.from({ length: cards }, (_, index) => <div className="portal-indicator-card skeleton-indicator-card" key={index}><header><Skeleton className="skeleton-short" /><Skeleton className="skeleton-short" /></header><div className="portal-indicator-grid">{Array.from({ length: 10 }, (_, cell) => <div key={cell}><Skeleton className="skeleton-label" /><Skeleton className="skeleton-value" /></div>)}</div></div>)}<span className="skeleton-sr">A carregar indicadores…</span></div>;
}

export function SkeletonDocumentList({ rows = 4 }: { rows?: number }) {
  return <div className="skeleton-document-list" role="status" aria-label="A carregar documentos">{Array.from({ length: rows }, (_, index) => <div className="skeleton-document-row" key={index}><Skeleton className="skeleton-file-icon" /><div><Skeleton className="skeleton-copy" /><Skeleton className="skeleton-short" /><Skeleton className="skeleton-short" /></div><Skeleton className="skeleton-action" /></div>)}<span className="skeleton-sr">A carregar documentos…</span></div>;
}

export function SkeletonObligationList({ rows = 3 }: { rows?: number }) {
  return <div className="skeleton-obligation-list" role="status" aria-label="A carregar obrigações">{Array.from({ length: rows }, (_, index) => <div className="obligation-portal-card skeleton-obligation-card" key={index}><header><div><Skeleton className="skeleton-copy" /><Skeleton className="skeleton-short" /></div><Skeleton className="skeleton-status" /></header><Skeleton className="skeleton-copy" /><Skeleton className="skeleton-short" /></div>)}<span className="skeleton-sr">A carregar obrigações…</span></div>;
}

export function SkeletonCompany() {
  return <section className="skeleton-company" role="status" aria-label="A carregar dados da empresa"><Skeleton className="skeleton-title" /><Skeleton className="skeleton-copy" /><div className="portal-company-grid">{Array.from({ length: 12 }, (_, index) => <article key={index}><Skeleton className="skeleton-label" /><Skeleton className="skeleton-value" /></article>)}</div><span className="skeleton-sr">A carregar dados da empresa…</span></section>;
}

export function SkeletonCompanyFields({ fields = 8 }: { fields?: number }) {
  return <div className="settings-profile-grid skeleton-company-fields" role="status" aria-label="A carregar dados da empresa">{Array.from({ length: fields }, (_, index) => <div key={index}><Skeleton className="skeleton-label" /><Skeleton className="skeleton-value" /></div>)}<span className="skeleton-sr">A carregar dados da empresa…</span></div>;
}

export function SkeletonSettingsGrid({ cards = 7 }: { cards?: number }) {
  return <div className="portal-company-grid" role="status" aria-label="A carregar configurações">{Array.from({ length: cards }, (_, index) => <article key={index}><Skeleton className="skeleton-label" /><Skeleton className="skeleton-value" /></article>)}<span className="skeleton-sr">A carregar configurações…</span></div>;
}

export function SkeletonNotificationList({ rows = 4 }: { rows?: number }) {
  return <div className="notification-list" role="status" aria-label="A carregar notificações">{Array.from({ length: rows }, (_, index) => <article className="notification-card" key={index}><div className="notification-copy"><div className="skeleton-notification-heading"><Skeleton className="skeleton-copy" /><Skeleton className="skeleton-short" /></div><Skeleton className="skeleton-notification-message" /><Skeleton className="skeleton-short" /></div><Skeleton className="skeleton-action" /></article>)}<span className="skeleton-sr">A carregar notificações…</span></div>;
}

export function SkeletonTable({ columns, rows = 5 }: { columns: number; rows?: number }) {
  const gridTemplateColumns = `repeat(${columns}, minmax(45px, 1fr))`;
  return <div className="skeleton-table" role="status" aria-label="A carregar tabela"><div className="skeleton-table-row skeleton-table-head" style={{ gridTemplateColumns }}>{Array.from({ length: columns }, (_, index) => <Skeleton className="skeleton-cell" key={index} />)}</div>{Array.from({ length: rows }, (_, row) => <div className="skeleton-table-row" style={{ gridTemplateColumns }} key={row}>{Array.from({ length: columns }, (_, index) => <Skeleton className="skeleton-cell" key={index} />)}</div>)}<span className="skeleton-sr">A carregar tabela…</span></div>;
}

export function SkeletonReportDetail() {
  return <article className="report-viewer skeleton-report-detail" role="status" aria-label="A carregar relatório"><Skeleton className="skeleton-short" /><Skeleton className="skeleton-title" /><Skeleton className="skeleton-copy" /><div className="skeleton-detail-fields">{Array.from({ length: 2 }, (_, index) => <div key={index}><Skeleton className="skeleton-short" /><Skeleton className="skeleton-copy" /></div>)}</div><div className="skeleton-panel skeleton-chart"><Skeleton className="skeleton-title" /><Skeleton className="skeleton-chart-area" /></div><span className="skeleton-sr">A carregar relatório…</span></article>;
}

export function SkeletonMyClients({ rows = 3 }: { rows?: number }) {
  return <div className="my-clients-grid skeleton-my-clients" role="status" aria-label="A carregar clientes">{Array.from({ length: rows }, (_, index) => <article className="my-client-card" key={index}><Skeleton className="skeleton-short" /><Skeleton className="skeleton-copy" />{Array.from({ length: 3 }, (_, cell) => <div className="skeleton-client-field" key={cell}><Skeleton className="skeleton-label" /><Skeleton className="skeleton-value" /></div>)}</article>)}<span className="skeleton-sr">A carregar clientes…</span></div>;
}

export function SkeletonManagementDashboard({ manager = true }: { manager?: boolean }) {
  const count = manager ? 10 : 9;
  return <section className="skeleton-management" role="status" aria-label="A carregar painel de gestão"><div className="management-stat-grid">{Array.from({ length: count }, (_, index) => <div className="management-stat-card skeleton-management-card" key={index}><Skeleton className="skeleton-short" /><Skeleton className="skeleton-metric" /><Skeleton className="skeleton-short" /></div>)}</div><div className="dashboard-shortcuts skeleton-shortcuts"><Skeleton className="skeleton-copy" /><Skeleton className="skeleton-copy" /></div><section className="dashboard-recent"><header><Skeleton className="skeleton-title" /><Skeleton className="skeleton-short" /></header><SkeletonTable columns={5} rows={4} /></section><span className="skeleton-sr">A carregar painel de gestão…</span></section>;
}

export function SkeletonList({ rows = 4 }: { rows?: number }) {
  return <div className="skeleton-list" role="status" aria-label="A carregar lista">{Array.from({ length: rows }, (_, index) => <div className="skeleton-list-row" key={index}><Skeleton className="skeleton-short" /><Skeleton className="skeleton-copy" /></div>)}<span className="skeleton-sr">A carregar…</span></div>;
}

export function SkeletonForm() {
  return <div className="skeleton-panel skeleton-form" role="status" aria-label="A carregar formulário">{Array.from({ length: 5 }, (_, index) => <div key={index}><Skeleton className="skeleton-short" /><Skeleton className="skeleton-input" /></div>)}<span className="skeleton-sr">A carregar…</span></div>;
}
