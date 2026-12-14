import { useSyncExternalStore } from "react";

export const SIDEBAR_STORAGE_KEY = "orbisnex:sidebar-collapsed";
const SIDEBAR_EVENT = "orbisnex:sidebar-preference";

function readSidebarPreference() {
  try { return window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === "true"; } catch { return false; }
}

function subscribeSidebarPreference(listener: () => void) {
  window.addEventListener(SIDEBAR_EVENT, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(SIDEBAR_EVENT, listener);
    window.removeEventListener("storage", listener);
  };
}

export function useSidebarPreference(): [boolean, (value: boolean) => void] {
  const collapsed = useSyncExternalStore(subscribeSidebarPreference, readSidebarPreference, () => false);
  const setCollapsed = (value: boolean) => {
    try { window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(value)); } catch { /* Preferência apenas nesta sessão. */ }
    window.dispatchEvent(new CustomEvent(SIDEBAR_EVENT, { detail: value }));
  };
  return [collapsed, setCollapsed];
}
