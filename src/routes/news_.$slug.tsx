import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ExternalLink,
  Link2,
  Linkedin,
  MessageCircle,
} from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/site/Reveal";
import { DisclosureCard, DisclosureVisual } from "@/components/site/DisclosureCard";
import { getDisclosure, type DisclosureBlock } from "@/lib/disclosures";
import { SAUDI_EXCHANGE, categoryLabel, formatDisplayDate } from "@/lib/news";
import { useLanguage } from "@/hooks/use-language";

// File is `news_.$slug` (not `news.$slug`) so the article is NOT nested inside
// the /news list route — that route renders no <Outlet/>, which made every
// article URL show the list page. The public URL is still /news/<slug>.
export const Route = createFileRoute("/news_/$slug")({
  loader: async ({ params }) => {
    const result = await getDisclosure({ data: params.slug });
    if (!result) throw notFound();
    return result;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.item.title} — East Pipes` },
          { name: "description", content: loaderData.item.excerpt },
          { property: "og:title", content: loaderData.item.title },
          { property: "og:description", content: loaderData.item.excerpt },
          { property: "og:type", content: "article" },
        ]
      : [{ title: "Announcement — East Pipes" }],
  }),
  component: ArticlePage,
});

function Block({ block }: { block: DisclosureBlock }) {
  switch (block.type) {
    case "p":
      return <p className="text-lg leading-relaxed text-muted-foreground">{block.text}</p>;
    case "link":
      return (
        <a
          href={block.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-medium text-brand hover:underline"
        >
          {block.text} <ExternalLink className="h-4 w-4" />
        </a>
      );
    case "image": {
      const img = (
        <img
          src={block.src}
          alt={block.alt}
          loading="lazy"
          className="w-full rounded-2xl border border-border"
        />
      );
      return block.href ? (
        <a href={block.href} target="_blank" rel="noopener noreferrer">
          {img}
        </a>
      ) : (
        img
      );
    }
    case "table":
      return (
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[480px] text-start text-sm">
            {block.head.length > 0 && (
              <thead className="bg-secondary">
                <tr>
                  {block.head.map((h, i) => (
                    <th
                      key={i}
                      scope="col"
                      className="px-4 py-3 text-start font-semibold text-foreground"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody className="divide-y divide-border">
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td
                      key={c}
                      className={`px-4 py-3 align-top ${c === 0 ? "font-medium text-foreground" : "text-muted-foreground"}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {block.foot && (
            <p className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
              {block.foot}
            </p>
          )}
        </div>
      );
  }
}

function ShareBar({ title }: { title: string }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const share = (build: (url: string, text: string) => string) => () => {
    const url = window.location.href;
    window.open(
      build(encodeURIComponent(url), encodeURIComponent(title)),
      "_blank",
      "noopener,noreferrer",
    );
  };
  const copy = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* user cancelled */
    }
  };
  const btn =
    "flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-brand hover:text-brand";
  return (
    <div className="sticky top-28 flex gap-3 md:flex-col">
      <span className="hidden text-xs uppercase tracking-widest text-muted-foreground md:block">
        {t("Share", "مشاركة")}
      </span>
      <button
        type="button"
        aria-label={t("Share on LinkedIn", "مشاركة على لينكدإن")}
        className={btn}
        onClick={share((u) => `https://www.linkedin.com/sharing/share-offsite/?url=${u}`)}
      >
        <Linkedin className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label={t("Share on X", "مشاركة على إكس")}
        className={btn}
        onClick={share((u, x) => `https://twitter.com/intent/tweet?url=${u}&text=${x}`)}
      >
        <span className="text-sm font-semibold leading-none">𝕏</span>
      </button>
      <button
        type="button"
        aria-label={t("Share on WhatsApp", "مشاركة على واتساب")}
        className={btn}
        onClick={share((u, x) => `https://wa.me/?text=${x}%20${u}`)}
      >
        <MessageCircle className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label={copied ? t("Link copied", "تم نسخ الرابط") : t("Copy link", "نسخ الرابط")}
        className={btn}
        onClick={copy}
      >
        {copied ? <Check className="h-4 w-4 text-brand" /> : <Link2 className="h-4 w-4" />}
      </button>
    </div>
  );
}

function ArticlePage() {
  const { item, related } = Route.useLoaderData();
  // Labels inside the article follow the article's own language/direction.
  const t = (en: string, ar: string) => (item.lang === "ar" ? ar : en);
  const dir = item.lang === "ar" ? "rtl" : "ltr";
  const hasBody = item.blocks.length > 0;

  return (
    <div className="bg-background">
      <Header overlay={false} />
      <main className="brand-theme">
        <article dir={dir} lang={item.lang}>
          <header className="container-wide pt-36 pb-10 md:pt-44">
            <Link
              to="/news"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-brand"
            >
              <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" /> {t("All news", "جميع الأخبار")}
            </Link>
            <div className="mt-8 flex items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
              <span className="text-brand">{categoryLabel(item.category, item.lang)}</span>
              <span>·</span>
              <time dateTime={item.iso}>{formatDisplayDate(item.iso, item.lang)}</time>
            </div>
            <h1 className="mt-5 max-w-4xl text-balance text-3xl font-semibold leading-tight text-foreground md:text-5xl">
              {item.title}
            </h1>
          </header>

          <div className="container-wide">
            <DisclosureVisual item={item} large className="aspect-[16/6] rounded-2xl" />
          </div>

          <div className="container-wide grid gap-10 py-16 md:grid-cols-12 md:py-20">
            <div className="md:col-span-2">
              <ShareBar title={item.title} />
            </div>

            <div className="md:col-span-8 md:col-start-3">
              <div className="space-y-6">
                {hasBody ? (
                  item.blocks.map((block, i) => <Block key={i} block={block} />)
                ) : (
                  <p className="text-lg leading-relaxed text-muted-foreground">{item.excerpt}</p>
                )}
              </div>

              <div className="mt-12 flex flex-wrap gap-3">
                {item.exchangeUrl && (
                  <a
                    href={item.exchangeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground transition hover:bg-brand/90"
                  >
                    {t("View on Saudi Exchange", "عرض على تداول السعودية")}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {item.sourceUrl !== item.exchangeUrl && (
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-brand hover:text-brand"
                  >
                    {t("Original disclosure", "الإعلان الأصلي")}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <a
                  href={SAUDI_EXCHANGE.profile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-brand hover:text-brand"
                >
                  {t("All disclosures on Saudi Exchange", "جميع الإعلانات على تداول السعودية")}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-8 rounded-2xl border border-border bg-secondary p-6">
                <p className="text-sm text-muted-foreground">
                  {t(
                    "This is an official disclosure by East Pipes Integrated Company for Industry (Saudi Exchange: 1321). In case of any discrepancy, the version published on the Saudi Exchange prevails. For investor enquiries, visit ",
                    "هذا إعلان رسمي صادر عن شركة أنابيب الشرق المتكاملة للصناعة (تداول: 1321). في حال وجود أي اختلاف، يُعتمد النص المنشور على موقع تداول السعودية. لاستفسارات المستثمرين، تفضل بزيارة ",
                  )}
                  <Link to="/investor-relations" className="font-medium text-brand">
                    {t("Investor Relations", "علاقات المستثمرين")}
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section className="border-t border-border py-20">
            <div className="container-wide">
              <div className="flex items-end justify-between">
                <h2 className="text-2xl font-semibold text-foreground">
                  {t("Related announcements", "إعلانات ذات صلة")}
                </h2>
                <Link
                  to="/news"
                  className="inline-flex items-center gap-2 text-sm font-medium text-ink transition hover:text-brand"
                >
                  {t("View all", "عرض الكل")} <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                </Link>
              </div>
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {related.map((a, i) => (
                  <Reveal key={a.slug} delay={((i % 3) + 1) as 1 | 2 | 3}>
                    <DisclosureCard item={a} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
