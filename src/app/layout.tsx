import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Orbisnex | Consultoria inteligente para um futuro mais sólido",
  description:
    "Soluções estratégicas em consultoria, contabilidade e gestão para impulsionar o crescimento do seu negócio.",
  icons: {
    icon: "/orbisnex-favicon.svg",
    shortcut: "/orbisnex-favicon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-AO"
      className="h-full antialiased"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Script id="orbisnex-theme-bootstrap" strategy="beforeInteractive">{`(()=>{try{const p=localStorage.getItem("orbisnex:theme");const v=p==="light"||p==="dark"?p:(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=v;document.documentElement.style.colorScheme=v}catch{document.documentElement.dataset.theme="light"}})();`}</Script>
      </body>
    </html>
  );
}
