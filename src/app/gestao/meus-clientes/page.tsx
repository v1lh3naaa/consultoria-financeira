import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import MyClients from "@/app/components/MyClients";

export const dynamic = "force-dynamic";

export default async function MyClientsPage() {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (!user.perfis?.includes("Consultor") || !user.consultorId) redirect("/portal");
  return <section className="workspace-shell"><div className="workspace-card workspace-wide"><p className="eyebrow">CARTEIRA DE CLIENTES</p><h2 className="private-content-title">Meus Clientes</h2><p>Empresas activas atribuídas à sua conta de consultor.</p><MyClients consultantId={user.consultorId} /></div></section>;
}

