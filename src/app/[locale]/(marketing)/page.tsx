import Link from "next/link";
import Image from "next/image";
import { ArrowRight, FileText, PlayCircle, Star } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { home } from "@/content/home";
import { getOffering, listDepartments } from "@/content/catalog";
import { getCaseStudy } from "@/content/case-studies";
import { tools } from "@/content/tools";
import { getPosts } from "@/content/blog";
import { href, pageMetadata } from "@/lib/seo";
import { overviewVideoUrl } from "@/lib/site";
import { formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HeroLights } from "@/components/site/hero-lights";
import { FinalCta, SectionHeading } from "@/components/site/sections";
import { TrackedLink } from "@/components/site/tracked-link";
import { Variant } from "@/components/experiments/variant";
import { CtaLabel } from "@/components/experiments/cta-label";
import { TeamSection } from "@/components/site/founder";
import { ServiceModelGrid } from "@/components/site/catalog";
import { ComplianceBand } from "@/components/site/catalog-blocks";
import { Icon } from "@/components/site/icons";
import { CountUp } from "@/components/site/count-up";
import { asset } from "@/lib/utils";
import { art, artSmall, postCover } from "@/content/art";
import { CardArt } from "@/components/site/art-image";
import { ProductGallery } from "@/components/site/product-gallery";
import { RoiCalculatorLazy } from "@/components/site/roi-calculator-lazy";
import { ProofStrip } from "@/components/site/proof-strip";

export function generateMetadata({ params }: { params: { locale: Locale } }) {
  const l = params.locale;
  return pageMetadata({
    locale: l,
    path: "/",
    title: home.seo.title[l],
    description: home.seo.description[l],
    keywords: home.seo.keywords[l],
    absoluteTitle: true,
  });
}

export default async function HomePage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const dict = getDictionary(locale);
  const posts = (await getPosts()).slice(0, 2);
  const ipe = getOffering("ai-production-scheduling");
  const starTrans = getCaseStudy("star-trans");
  const departments = listDepartments();
  const n = (i: number) => new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-US", { minimumIntegerDigits: 2 }).format(i + 1);
  const systems = ipe?.integrations ?? [];

  return (
    <>
      {/* 1 · HERO – dark stage with an ember glow and twinkling stars (HeroLights). */}
      <section className="hero-home relative isolate overflow-hidden text-white">
        <div className="hero-home__spot absolute inset-0 -z-10" aria-hidden />
        <div className="grid-pattern absolute inset-0 -z-10" aria-hidden />
        <HeroLights />
        <div className="container relative pb-16 pt-14 md:pb-20 md:pt-20 lg:pt-24">
          <div className="mx-auto max-w-6xl text-center">
            <ul className="flex flex-wrap justify-center gap-2">
              {home.badges[locale].map((b, i) => (
                <li key={b}>
                  <Badge variant="glass" className="animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                    {i === 0 ? <Star className="h-3 w-3 fill-brand-orange text-brand-orange" aria-hidden /> : null}
                    {b}
                  </Badge>
                </li>
              ))}
            </ul>
            {/* A/B test "hero" (content/experiments.ts): version B is home.h1B.
                Line 1 is the statement (one line from lg up); the rest takes the accent. */}
            <h1 className="h-display hero-title mt-8">
              {(["a", "b"] as const).map((v) => (
                <Variant key={v} exp="hero" v={v}>
                  {(v === "a" ? home.h1 : home.h1B)[locale].map((line, i) => (
                    <span
                      key={line}
                      className={`rise block ${i === 0 ? "hero-line-1 text-[#F3F6FA]" : `title-accent text-[0.62em] ${i === 1 ? "mt-3" : ""}`}`}
                      style={{ animationDelay: `${i * 120}ms` }}
                    >
                      {line}
                    </span>
                  ))}
                </Variant>
              ))}
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">{home.h2[locale]}</p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <TrackedLink
                  href={href(locale, "/demo")}
                  event={{ name: "cta_click", params: { cta: "book_demo", location: "home_hero" } }}
                >
                  <CtaLabel locale={locale} />
                  <ArrowRight className="btn-icon" />
                </TrackedLink>
              </Button>
              {overviewVideoUrl ? (
                <Button asChild size="lg" variant="inverse">
                  <a href={overviewVideoUrl} target="_blank" rel="noopener noreferrer">
                    <PlayCircle className="h-5 w-5" />
                    {dict.cta.watchVideo}
                  </a>
                </Button>
              ) : (
                <Button asChild size="lg" variant="inverse" className="w-full sm:w-auto">
                  <Link href={href(locale, "/solutions/ai-production-scheduling")}>{home.platform.cta[locale]}</Link>
                </Button>
              )}
            </div>
          </div>
          {/* 3D artwork: the plant connected to an AI planning core. Edges fade into the
              stage; it floats gently (off with reduced motion). */}
          <div className="hero-art mx-auto mt-6 max-w-5xl md:-mt-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/images/hero/smart-factory.webp")}
              srcSet={`${asset("/images/hero/smart-factory-768.webp")} 768w, ${asset("/images/hero/smart-factory.webp")} 1536w`}
              sizes="(min-width: 1024px) 1024px, 100vw"
              width={1536}
              height={1024}
              alt={home.heroArt[locale]}
              decoding="async"
              fetchPriority="low"
              className="block h-auto w-full"
            />
          </div>
          {/* Systems strip – the platforms IPE connects to (not customer logos). */}
          {systems.length ? (
            <div className="mx-auto mt-4 max-w-4xl border-t border-white/[0.07] pt-8 md:mt-6">
              <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                {home.integratesLabel[locale]}
              </p>
              <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-3" dir="ltr">
                {systems.map((s) => (
                  <li key={s} className="text-lg font-bold tracking-wide text-white/60 md:text-xl">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      {/* 2 · THE PROBLEM WE SOLVE – 3D artwork (spreadsheet chaos → live schedule) beside the story. */}
      <section className="section">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="section-art">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(art.problem.src)}
              srcSet={`${asset(artSmall(art.problem.src))} 768w, ${asset(art.problem.src)} 1536w`}
              sizes="(min-width: 1024px) 560px, 100vw"
              width={1536}
              height={1024}
              alt={art.problem.alt[locale]}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </div>
          <div>
            <h2 className="h-section text-brand-navy">{home.problemSolve.title[locale]}</h2>
            <span className="title-rule" aria-hidden />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              {home.problemSolve.paras[locale].map((p, i) => (
                <p key={i} className={i === 1 ? "font-semibold text-brand-navy" : undefined}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3 · THE PLATFORM – IPE: pill label, name, intro, integrations, real screens. */}
      {ipe?.media?.length ? (
        <section className="section pt-0" id="product">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow">{home.platform.eyebrow[locale]}</p>
              <h2 className="h-section mt-4 text-brand-navy" dir="ltr">
                {home.platform.title[locale]}
              </h2>
              <span className="title-rule mx-auto" aria-hidden />
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{home.platform.intro[locale]}</p>
              <p className="mt-4 italic text-muted-foreground">{home.platform.integrates[locale]}</p>
            </div>
            <div className="glow-frame mx-auto mt-12 max-w-5xl p-2 md:p-3">
              <ProductGallery media={ipe.media} locale={locale} note={dict.common.sampleData} />
            </div>
            <div className="mt-10 flex justify-center">
              <Button asChild>
                <Link href={href(locale, "/solutions/ai-production-scheduling")}>
                  {home.platform.cta[locale]}
                  <ArrowRight className="btn-icon" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      ) : null}

      {/* 4 · PROOF – two-tone title, two groups of verifiable figures. */}
      <section className="section" aria-labelledby="proof-title">
        <div className="container">
          <h2 id="proof-title" className="h-section text-center">
            <span className="block text-brand-navy">{home.proofNumbers.title[locale][0]}</span>
            <span className="title-accent block">{home.proofNumbers.title[locale][1]}</span>
          </h2>
          <div className="mt-14 grid gap-10 lg:grid-cols-[2fr_3fr]">
            <ProofGroup
              label={home.proofNumbers.team[locale]}
              items={[
                { value: 55, suffix: "+", label: home.stats.erp[locale] },
                { value: 24, label: home.stats.years[locale] },
              ]}
              locale={locale}
            />
            <ProofGroup
              label={home.proofNumbers.plant[locale]}
              items={[
                { value: 80, prefix: "−", suffix: "%", label: home.stats.planning[locale] },
                { value: 8, label: home.stats.weeks[locale] },
                { value: 60, prefix: "<", suffix: "s", label: home.proofNumbers.schedule[locale] },
              ]}
              locale={locale}
            />
          </div>
        </div>
      </section>

      {/* 5 · SOLUTIONS BY DEPARTMENT – numbered "suite" cards. */}
      <section className="section">
        <div className="container">
          <SectionHeading title={home.suites.title[locale]} lead={home.suites.lead[locale]} />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((d, i) => (
              <li key={d.slug}>
                <Link
                  href={href(locale, `/departments/${d.slug}`)}
                  className="card-dark lift group flex h-full flex-col rounded-2xl p-6"
                >
                  <span className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-brand-orange">{n(i)}</span>
                    <Icon name={d.icon} className="h-5 w-5 text-white/40 transition-colors group-hover:text-brand-orange" />
                  </span>
                  <span className="mt-4 text-lg font-bold text-brand-navy">{d.title[locale]}</span>
                  <span className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{d.summary[locale]}</span>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-orange">
                    {dict.common.learnMore}
                    <ArrowRight className="btn-icon h-4 w-4" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6 · CASE STUDIES & INSIGHTS – image card for the case, tagged article cards. */}
      <section className="section">
        <div className="container">
          <SectionHeading title={home.cases.title[locale]} lead={home.cases.lead[locale]} />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {starTrans ? (
              <Link
                href={href(locale, `/case-studies/${starTrans.slug}`)}
                className="card-dark lift group flex flex-col overflow-hidden rounded-2xl"
              >
                <CardArt a={art.transformerPlant} />
                <span className="flex flex-1 flex-col p-6">
                  <span className="eyebrow self-start">{home.cases.tag[locale]}</span>
                  <span className="mt-4 text-lg font-bold leading-snug text-brand-navy">{starTrans.title[locale]}</span>
                  <span className="mt-2 text-sm text-muted-foreground">{starTrans.summary[locale]}</span>
                </span>
              </Link>
            ) : null}
            {posts.map((p) => (
              <Link
                key={p.slug}
                href={href(locale, `/blog/${p.slug}`)}
                className="card-dark lift group flex flex-col overflow-hidden rounded-2xl"
              >
                {/* Cover: the category's 3D artwork, else a glow on the grid pattern. */}
                {postCover(p) ? (
                  <CardArt a={postCover(p)} />
                ) : (
                  <span
                    className="hero-bg relative block aspect-[16/10] overflow-hidden border-b border-white/[0.06]"
                    aria-hidden
                  >
                    <span className="grid-pattern absolute inset-0" />
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-brand-orange transition-transform duration-500 group-hover:scale-110">
                        <FileText className="h-7 w-7" />
                      </span>
                    </span>
                  </span>
                )}
                <span className="flex flex-1 flex-col p-6">
                  <span className="eyebrow self-start">{p.category[locale]}</span>
                  <span className="mt-4 text-lg font-bold leading-snug text-brand-navy">{p.title[locale]}</span>
                  <span className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">{p.excerpt[locale]}</span>
                  <span className="mt-4 text-xs text-muted-foreground">{formatDate(p.publishedAt, locale)}</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button asChild>
              <Link href={href(locale, "/case-studies")}>
                {home.cases.cta[locale]}
                <ArrowRight className="btn-icon" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* PROOF – logos and approved testimonials; renders nothing until data exists (content/proof.ts). */}
      <ProofStrip locale={locale} />

      {/* 7 · HOW WE WORK – Consult / Build / Integrate. */}
      <section className="section" id="services">
        <div className="container">
          <SectionHeading
            eyebrow={home.services.eyebrow[locale]}
            title={home.services.title[locale]}
            lead={home.services.lead[locale]}
          />
          {/* 3D artwork: the three steps as linked platforms, above their cards. */}
          <div className="section-art mx-auto mt-8 max-w-5xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(art.consultBuildIntegrate.src)}
              srcSet={`${asset(artSmall(art.consultBuildIntegrate.src))} 768w, ${asset(art.consultBuildIntegrate.src)} 1536w`}
              sizes="(min-width: 1024px) 1024px, 100vw"
              width={1536}
              height={800}
              alt={art.consultBuildIntegrate.alt[locale]}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </div>
          <div className="mt-8">
            <ServiceModelGrid locale={locale} dict={dict} />
          </div>
        </div>
      </section>

      {/* COMPLIANCE DEADLINES – from catalog/compliance.ts */}
      <ComplianceBand locale={locale} dict={dict} />

      {/* 8 · TRY IT – savings calculator and free tools, no sign-up. */}
      <section className="section" id="try">
        <div className="container">
          <SectionHeading eyebrow={home.tryIt.eyebrow[locale]} title={home.tryIt.title[locale]} lead={home.tryIt.lead[locale]} />
          <div className="mt-12">
            <RoiCalculatorLazy locale={locale} dict={dict} />
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {tools.map((t) => (
              <li key={t.slug}>
                <Link
                  href={href(locale, `/tools/${t.slug}`)}
                  className="card-dark lift group flex h-full items-start justify-between gap-4 rounded-2xl p-5"
                >
                  <span>
                    <span className="font-bold text-brand-navy group-hover:underline">{t.title[locale]}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{t.summary[locale]}</span>
                  </span>
                  <ArrowRight className="btn-icon mt-1 h-5 w-5 shrink-0 text-brand-orange" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TeamSection locale={locale} dict={dict} />

      <FinalCta
        locale={locale}
        dict={dict}
        title={home.finalCta.title[locale]}
        body={home.finalCta.body[locale]}
        location="home_final"
      />
    </>
  );
}

/** A labelled group of figure tiles (count up on scroll). */
function ProofGroup({
  label,
  items,
  locale,
}: {
  label: string;
  items: { value: number; prefix?: string; suffix?: string; label: string }[];
  locale: Locale;
}) {
  return (
    <div>
      <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">{label}</p>
      <dl className={`mt-5 grid gap-4 ${items.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {items.map((s) => (
          <div key={s.label} className="card-dark flex flex-col rounded-2xl px-4 py-7 text-center">
            <dt className="order-2 mt-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">{s.label}</dt>
            <dd className="order-1 text-4xl font-bold text-brand-navy md:text-5xl" dir="ltr">
              <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} locale={locale} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
