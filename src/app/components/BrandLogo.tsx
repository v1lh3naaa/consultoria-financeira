import Image from "next/image";

type BrandLogoProps = {
  appearance?: "light" | "dark";
  orientation?: "horizontal" | "vertical" | "symbol";
  monochrome?: boolean;
  className?: string;
};

const assets = {
  dark: {
    horizontal: "/orbisnex-logo-horizontal.svg",
    vertical: "/orbisnex-logo-vertical.svg",
    symbol: "/orbisnex-symbol.svg",
  },
  light: {
    horizontal: "/orbisnex-logo-horizontal-light.svg",
    vertical: "/orbisnex-logo-vertical-light.svg",
    symbol: "/orbisnex-symbol.svg",
  },
} as const;

export default function BrandLogo({
  appearance = "dark",
  orientation = "horizontal",
  monochrome = false,
  className,
}: BrandLogoProps) {
  const src = monochrome
    ? "/orbisnex-logo-monochrome.svg"
    : assets[appearance][orientation];
  const dimensions =
    orientation === "symbol"
      ? { width: 128, height: 128 }
      : orientation === "vertical"
        ? { width: 420, height: 420 }
        : { width: 740, height: 150 };

  return (
    <Image
      src={src}
      alt="Orbisnex — Consultoria, Soluções, Resultados"
      width={dimensions.width}
      height={dimensions.height}
      className={className}
      priority={orientation === "horizontal"}
    />
  );
}
