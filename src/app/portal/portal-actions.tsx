"use client";

import { useRouter } from "next/navigation";

export default function PortalActions() {
  const router = useRouter();
  async function logout() { await fetch("/api/session/logout", { method: "POST" }); router.replace("/login"); router.refresh(); }
  return <button className="workspace-logout" onClick={logout}>Terminar sessão</button>;
}
