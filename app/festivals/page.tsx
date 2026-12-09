import Link from "next/link";
import { pageMeta } from "@/lib/seo/meta";
import { PostIndex, hasPublishedPosts } from "@/components/PostPages";
import { IconCalendar } from "@/components/icons";
import { CALENDAR_PATH, getFestivalCalendar } from "@/lib/data/calendar";

export const generateMetadata = () =>
  pageMeta({
  title: "Varanasi festivals – dates and visitor guide",
  description: "Upcoming festivals in Varanasi with dates, where to go, crowd tips and where to stay.",
  path: "/festivals/",
  noindex: !hasPublishedPosts("festivals"),
  });

export default function Page() {
  const cal = getFestivalCalendar();
  return (
    <PostIndex
      kind="festivals"
      title="Festivals in Varanasi"
      lead="Upcoming festivals in Varanasi with dates, where to go, crowd tips and where to stay."
      top={
        <Link href={CALENDAR_PATH} className="card group mb-6 flex items-center gap-4 p-5 sm:p-6">
          <span className="icon-tile h-11 w-11 shrink-0">
            <IconCalendar className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-[1.15rem] font-semibold group-hover:text-gold-ink">Festival calendar {cal.year}</span>
            <span className="block text-muted">All {cal.events.length} main festivals with dates and crowd levels. Check what falls during your visit.</span>
          </span>
        </Link>
      }
    />
  );
}
