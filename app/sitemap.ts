import { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/mdx";
import { exercisePages } from "./exercitii/data";
import { alimentPages } from "./alimente/data";
import { dietPages } from "./diete/data";
import { CHAT_ENABLED } from "@/lib/features";

const baseUrl = "https://gymbro.ro";

// Paginile statice indexabile. /termeni și /confidentialitate sunt noindex, deci nu intră aici.
// Nu punem lastModified unde nu avem o dată reală: o dată falsă (new Date() la fiecare build)
// îl învață pe Google să ignore câmpul pe tot site-ul.
const staticPaths = [
  "/",
  "/calculator",
  "/program-antrenament",
  "/meal-prep",
  "/imc",
  "/greutate-ideala",
  "/calculator-1rm",
  "/calculator-apa",
  "/body-fat",
  "/rest-timer",
  "/progress",
  "/suplimente",
  "/quiz-suplimente",
  "/blog",
  "/exercitii",
  "/alimente",
  "/diete",
  "/rpe-guide",
  "/yoga",
  "/yoga/yoga-incepatori",
  "/yoga/yoga-flexibilitate",
  "/yoga/yoga-stres",
  "/yoga/yoga-slabire",
  "/meditatie",
  "/meditatie/box-breathing",
  "/meditatie/respiratie-4-7-8",
  "/meditatie/body-scan",
  "/meditatie/morning-meditation",
  "/meditatie/sleep-meditation",
  "/resurse/ghid-sala",
  "/resurse/cheat-sheet",
  "/resurse/plan-alimentar",
  "/despre",
  "/faq",
  "/contact",
];

function toDate(value: string): Date | undefined {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const newestPost = posts
    .map((p) => toDate(p.updatedAt))
    .filter((d): d is Date => !!d)
    .sort((a, b) => b.getTime() - a.getTime())[0];

  const staticUrls: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: path === "/" ? baseUrl : `${baseUrl}${path}`,
    ...(path === "/blog" && newestPost ? { lastModified: newestPost } : {}),
  }));

  // Articolele vin din aceeași sursă ca ruta /blog/[slug] (content/blog/*.mdx)
  const blogUrls: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: toDate(post.updatedAt),
  }));

  const programmatic: MetadataRoute.Sitemap = [
    ...exercisePages.map((p) => ({ url: `${baseUrl}/exercitii/${p.slug}` })),
    ...alimentPages.map((p) => ({ url: `${baseUrl}/alimente/${p.slug}` })),
    ...dietPages.map((p) => ({ url: `${baseUrl}/diete/${p.slug}` })),
  ];

  const chatUrl: MetadataRoute.Sitemap = CHAT_ENABLED ? [{ url: `${baseUrl}/gymbro-ai` }] : [];

  return [...staticUrls, ...chatUrl, ...blogUrls, ...programmatic];
}
