"use client";

import { siteConfig } from "@/data/site";

export default function Logo({
  size = "md",
  light = false,
  variant = "full",
}) {
  if (variant === "mark") {
    const markSrc = light ? "/logo-mark-white.png" : "/logo-mark-dark.png";
    const h =
      size === "xl"
        ? "h-12 sm:h-14"
        : size === "lg"
        ? "h-8 sm:h-9"
        : "h-7";
    return (
      <img
        src={markSrc}
        alt={siteConfig.name}
        className={`${h} w-auto object-contain select-none transition-transform duration-500 ease-out hover:scale-105`}
        draggable="false"
      />
    );
  }

  const src = light ? "/logo-full-white.png" : "/logo-full-dark.png";
  const h =
    size === "xl"
      ? "h-28 sm:h-36"
      : size === "lg"
      ? "h-24 sm:h-28"
      : "h-[40px] sm:h-[46px]";

  return (
    <img
      src={src}
      alt={siteConfig.name}
      className={`${h} w-auto object-contain select-none transition-transform duration-300 ease-out hover:scale-[1.03]`}
      draggable="false"
    />
  );
}
