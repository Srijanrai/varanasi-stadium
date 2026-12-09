import { eventIcs, getFestivalCalendar } from "@/lib/data/calendar";

// One small calendar file per festival, written at build time: /festivals/2027/<id>.ics
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getFestivalCalendar().events.map((e) => ({ file: `${e.id}.ics` }));
}

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const cal = getFestivalCalendar();
  const event = cal.events.find((e) => `${e.id}.ics` === file);
  if (!event) return new Response("Not found", { status: 404 });
  return new Response(eventIcs(event, cal.lastChecked), { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
}
