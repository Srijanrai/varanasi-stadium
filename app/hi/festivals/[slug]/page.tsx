import { getHindiPost } from "@/lib/data/content";
import { pageMeta } from "@/lib/seo/meta";
import { HindiPostView, hindiPostParams } from "@/components/PostPages";

type Params = { slug: string };

export const dynamicParams = false;

// Hindi twins of festival pages. A festival has one only when content/festivals/hi/<slug>.md exists.
export function generateStaticParams() {
  return hindiPostParams("festivals");
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const p = getHindiPost("festivals", (await params).slug);
  if (!p) return {};
  const cover = p.photos[0];
  return pageMeta({
    title: p.title,
    description: p.summary,
    path: `/hi/festivals/${p.slug}/`,
    englishPath: `/festivals/${p.slug}/`,
    noindex: p.status !== "published",
    image: cover ? { url: cover.src, width: cover.width, height: cover.height, alt: cover.alt } : undefined,
  });
}

export default async function Page({ params }: { params: Promise<Params> }) {
  return <HindiPostView kind="festivals" slug={(await params).slug} />;
}
