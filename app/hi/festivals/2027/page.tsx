import { FestivalCalendarPage } from "@/components/FestivalCalendarPage";
import { CALENDAR_PATH, CALENDAR_PATH_HI, getFestivalCalendar } from "@/lib/data/calendar";
import { pageMeta } from "@/lib/seo/meta";

export const generateMetadata = () => {
  const cal = getFestivalCalendar();
  return pageMeta({
    title: `वाराणसी के त्योहार ${cal.year}: तारीख़, जगह और भीड़ (Festival Calendar)`,
    description: `${cal.year} में वाराणसी के ${cal.events.length} त्योहारों की तारीख़ें, मकर संक्रांति से देव दीपावली तक: कहाँ होता है, कितनी भीड़ रहती है, और आपकी यात्रा के दिनों में क्या है।`,
    path: CALENDAR_PATH_HI,
    englishPath: CALENDAR_PATH,
  });
};

export default function Page() {
  return <FestivalCalendarPage lang="hi" />;
}
