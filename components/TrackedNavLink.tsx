"use client";

import Link from "next/link";
import { track, type TrackEvent } from "@/lib/track";

/** An in-site link that records an analytics event when tapped. Uses next/link, so the visit stays one session. */
export function TrackedNavLink({
  href,
  event,
  params,
  className,
  hrefLang,
  children,
}: {
  href: string;
  event: TrackEvent;
  params?: Record<string, string | number | undefined>;
  className?: string;
  hrefLang?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} hrefLang={hrefLang} className={className} onClick={() => track(event, params)}>
      {children}
    </Link>
  );
}
