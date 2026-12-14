import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import DashboardLayout from "@/app/components/DashboardLayout";
import { ThemeProvider } from "@/app/components/ThemeProvider";

export const dynamic = "force-dynamic";

export default async function PortalLayout({ children }: { children: ReactNode }) {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (!user.perfis?.some((role: string) => ["Cliente", "Administrador", "Director", "Consultor"].includes(role))) redirect("/login?erro=acesso");
  return <ThemeProvider><DashboardLayout user={user} area="portal">{children}</DashboardLayout></ThemeProvider>;
}

