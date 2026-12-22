"use client";

import { useEffect, useState } from "react";

export type PerformanceTier = "high" | "medium" | "fallback";

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function usePerformanceTier(): PerformanceTier {
  const [tier, setTier] = useState<PerformanceTier>("medium");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !hasWebGLSupport()) {
      setTier("fallback");
      return;
    }

    const cores = navigator.hardwareConcurrency || 4;
    const isSmallScreen = window.innerWidth < 768;

    if (isSmallScreen || cores <= 4) {
      setTier("medium");
    } else {
      setTier("high");
    }
  }, []);

  return tier;
}

