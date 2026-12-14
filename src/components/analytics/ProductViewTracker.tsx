"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export function ProductViewTracker({ slug, name }: { slug: string; name: string }) {
  useEffect(() => {
    trackEvent("product_view", { product: slug, name });
  }, [slug, name]);
  return null;
}
