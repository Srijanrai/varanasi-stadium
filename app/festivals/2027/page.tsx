import { FestivalCalendarPage } from "@/components/FestivalCalendarPage";
import { CALENDAR_PATH, CALENDAR_PATH_HI, getFestivalCalendar } from "@/lib/data/calendar";
import { pageMeta } from "@/lib/seo/meta";

export const generateMetadata = () => {
  const cal = getFestivalCalendar();
  return pageMeta({
    title: `Varanasi festival calendar ${cal.year}: dates, places and crowds`,
    description: `Dates of ${cal.events.length} festivals in Varanasi in ${cal.year}, from Makar Sankranti to Dev Deepawali: where each happens, how crowded the city gets, and what falls during your visit.`,
    path: CALENDAR_PATH,
    hindiPath: CALENDAR_PATH_HI,
  });
};

export default function Page() {
  return <FestivalCalendarPage lang="en" />;
}
