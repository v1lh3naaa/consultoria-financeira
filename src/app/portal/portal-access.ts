import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";

export async function requirePortalClient() {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (!user.perfis?.includes("Cliente")) redirect("/portal");
  return user;
}
