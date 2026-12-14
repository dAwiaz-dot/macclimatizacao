"use client";

import type { AnchorHTMLAttributes } from "react";
import { trackEvent, type AnalyticsEventName } from "@/lib/analytics";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  event: AnalyticsEventName;
  eventParams?: Record<string, string | number | boolean | undefined>;
};

/** Link que registra um evento de analytics ao ser clicado. */
export function TrackedLink({ event, eventParams, onClick, href, ...rest }: Props) {
  const external = href?.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={(e) => {
        trackEvent(event, eventParams);
        onClick?.(e);
      }}
      {...rest}
    />
  );
}
