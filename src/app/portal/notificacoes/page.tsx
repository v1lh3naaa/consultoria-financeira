import PortalHeader from "../portal-header";
import NotificationCenter from "../../shared/notification-center";
import { requirePortalClient } from "../portal-access";
export const dynamic = "force-dynamic";
export default async function PortalNotificationsPage() { await requirePortalClient(); return <main className="workspace-shell"><PortalHeader /><section className="workspace-card workspace-wide"><p className="eyebrow">ACTUALIZAÇÕES DA SUA EMPRESA</p><h1>Notificações</h1><NotificationCenter /></section></main>; }
