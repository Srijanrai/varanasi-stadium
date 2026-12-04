import Link from "next/link";
import { IconChevron } from "./icons";

/** A short warning or tip card with one link, used on the home pages. */
export function InfoCard({
  Icon,
  tint = "bg-danger-tint",
  title,
  body,
  href,
  cta,
}: {
  Icon: (p: { className?: string }) => React.ReactElement;
  tint?: string;
  title: string;
  body: string;
  href: string;
  cta: string;
}) {
  return (
    <Link href={href} className="card group flex h-full gap-4 p-5">
      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full text-danger ${tint}`}>
        <Icon className="h-6 w-6 [stroke-width:2.2]" />
      </span>
      <span className="flex flex-col">
        <span className="font-bold">{title}</span>
        <span className="mt-1.5 text-sm text-muted">{body}</span>
        <span className="link mt-3 inline-flex items-center gap-1 text-sm">
          {cta} <IconChevron className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </span>
    </Link>
  );
}
