import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import DashboardLayout from "@/app/components/DashboardLayout";
import { ThemeProvider } from "@/app/components/ThemeProvider";

export const dynamic = "force-dynamic";

export default async function ManagementLayout({ children }: { children: ReactNode }) {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (!user.perfis?.some((role: string) => ["Administrador", "Director", "Consultor"].includes(role))) redirect("/portal");
  return <ThemeProvider><DashboardLayout user={user} area="staff">{children}</DashboardLayout></ThemeProvider>;
}

