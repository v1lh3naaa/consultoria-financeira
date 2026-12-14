import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import AccountSettings from "@/app/components/AccountSettings";

export const dynamic = "force-dynamic";

export default async function PortalAccountSettingsPage() {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (!user.perfis?.some((role: string) => ["Cliente", "Administrador", "Director", "Consultor"].includes(role))) redirect("/login?erro=acesso");
  return <section className="workspace-shell"><div className="workspace-card workspace-wide"><p className="eyebrow">CONTA E PREFERÊNCIAS</p><h2 className="private-content-title">Definições da Conta</h2><p>Consulte os seus dados, proteja a sessão e personalize a área privada.</p><AccountSettings user={user} /></div></section>;
}

