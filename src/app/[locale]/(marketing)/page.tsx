import Link from "next/link";
import { ArrowRight, Check, FileText, PlayCircle, Star } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { home } from "@/content/home";
import { getOffering, isProven, listDepartments, maturityOf, offeringsForDepartment } from "@/content/catalog";
import { getCaseStudy } from "@/content/case-studies";
import { tools } from "@/content/tools";
import { getPosts } from "@/content/blog";
import { href, pageMetadata } from "@/lib/seo";
import { overviewVideoUrl } from "@/lib/site";
import { asset, cn, formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FinalCta, SectionHeading } from "@/components/site/sections";
import { TrackedLink } from "@/components/site/tracked-link";
import { Variant } from "@/components/experiments/variant";
import { CtaLabel } from "@/components/experiments/cta-label";
import { TeamSection } from "@/components/site/founder";
import { ServiceModelGrid } from "@/components/site/catalog";
import { ComplianceBand } from "@/components/site/catalog-blocks";
import { Icon } from "@/components/site/icons";
import { CountUp } from "@/components/site/count-up";
import { art, artSmall, postCover } from "@/content/art";
import { CardArt, HeroArt } from "@/components/site/art-image";
import { ProductGallery } from "@/components/site/product-gallery";
import { RoiCalculatorLazy } from "@/components/site/roi-calculator-lazy";
import { ProofStrip } from "@/components/site/proof-strip";
import { LivePlanBoard } from "@/components/site/live-plan-board";
import { DepartmentPicker, type PickerDepartment } from "@/components/site/department-picker";
import { proposalHref } from "@/components/site/proposal-cta";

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
  const posts = (await getPosts()).slice(0, 3);
  const ipe = getOffering("ai-production-scheduling");
  const starTrans = getCaseStudy("star-trans");
  const systems = ipe?.integrations ?? [];
  // Department picker data is built here so the catalog stays on the server.
  const picker: PickerDepartment[] = listDepartments().map((d) => ({
    slug: d.slug,
    title: d.title[locale],
    owner: d.owner[locale],
    pains: d.pains[locale],
    icon: d.icon,
    accent: d.accent,
    href: href(locale, `/departments/${d.slug}`),
    bookHref: href(locale, "/demo") + `?area=${d.slug}`,
    proposalHref: offeringsForDepartment(d).some((o) => !isProven(o)) || d.roadmap?.length ? proposalHref(locale, d.slug) : null,
    offerings: offeringsForDepartment(d)
      .slice(0, 3)
      .map((o) => ({
        slug: o.slug,
        title: o.title[locale],
        summary: o.summary[locale],
        href: href(locale, `/solutions/${o.slug}`),
        badge: dict.common.maturity[maturityOf(o)].label,
      })),
  }));

  return (
    <>
      {/* 1 · HERO – the statement on one line, then the pitch beside a live plan
          board the visitor can break and watch re-plan (VELIXI's signature). */}
      <section className="hero-home relative isolate overflow-hidden text-white">
        <div className="hero-home__spot absolute inset-0 -z-10" aria-hidden />
        <div className="plan-grid absolute inset-0 -z-10" aria-hidden />
        <div className="container relative pb-16 pt-12 md:pb-20 md:pt-16 lg:pt-20">
          <ul className="flex flex-wrap gap-2">
            {home.badges[locale].map((b, i) => (
              <li key={b}>
                <Badge variant="glass" className="animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                  {i === 0 ? <Star className="h-3 w-3 fill-brand-orange text-brand-orange" aria-hidden /> : null}
                  {b}
                </Badge>
              </li>
            ))}
          </ul>
          {/* A/B test "hero" (content/experiments.ts): version B is home.h1B. */}
          <h1 className="h-display mt-7">
            {(["a", "b"] as const).map((v) => (
              <Variant key={v} exp="hero" v={v}>
                {(v === "a" ? home.h1 : home.h1B)[locale].map((line, i) => (
                  <span
                    key={line}
                    className={cn("rise block", i === 0 ? "hero-line-1 text-white" : "hero-sub mt-2 font-normal text-white/65")}
                    style={{ animationDelay: `${i * 120}ms` }}
                  >
                    {line}
                  </span>
                ))}
              </Variant>
            ))}
          </h1>
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div>
              <p className="max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">{home.h2[locale]}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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
              {/* Systems IPE connects to (not customer logos), as a console line. */}
              {systems.length ? (
                <p className="mt-10 font-mono text-xs leading-6 text-white/60">
                  <span className="text-signal">{home.integratesLabel[locale]}</span>{" "}
                  <span dir="ltr">{systems.join("  ·  ")}</span>
                </p>
              ) : null}
            </div>
            <LivePlanBoard locale={locale} />
          </div>
        </div>
      </section>

      {/* 2 · THE PLANNING WEEK – story beside the artwork, then the week drawn twice. */}
      <section className="section">
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <h2 className="h-section text-brand-navy">{home.problemSolve.title[locale]}</h2>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
                {home.problemSolve.paras[locale].map((p, i) => (
                  <p key={i} className={i === 1 ? "font-semibold text-brand-navy" : undefined}>
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <HeroArt a={art.problem} locale={locale} className="mx-auto w-full max-w-md lg:max-w-none" />
          </div>
          <WeekCompare locale={locale} />
        </div>
      </section>

      {/* 3 · THE ENGINE – what IPE does, beside real screens. */}
      {ipe?.media?.length ? (
        <section className="section border-t border-white/[0.06]" id="product">
          <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div>
              <p className="eyebrow">{home.platform.eyebrow[locale]}</p>
              <h2 className="h-section mt-4 text-brand-navy" dir="ltr">
                {home.platform.title[locale]}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{home.platform.intro[locale]}</p>
              <ul className="mt-8 space-y-4">
                {ipe.features.slice(0, 4).map((f) => (
                  <li key={f.title.en} className="flex gap-3">
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-signal">
                      <Icon name={f.icon} className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block font-semibold text-brand-navy">{f.title[locale]}</span>
                      <span className="block text-sm text-muted-foreground">{f.body[locale]}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-8">
                <Link href={href(locale, "/solutions/ai-production-scheduling")}>
                  {home.platform.cta[locale]}
                  <ArrowRight className="btn-icon" />
                </Link>
              </Button>
            </div>
            <div className="glow-frame self-start p-2 md:p-3">
              <ProductGallery media={ipe.media} locale={locale} note={dict.common.sampleData} />
            </div>
          </div>
        </section>
      ) : null}

      {/* 4 · PROOF – the Star Trans story as a timeline, then the figures. */}
      {starTrans ? (
        <section className="section" aria-labelledby="proof-title">
          <div className="container">
            <div className="card-dark signal-edge overflow-hidden">
              <div className="grid gap-8 p-6 md:p-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
                <div>
                  <p className="eyebrow">{home.proofNumbers.eyebrow[locale]}</p>
                  <h2 id="proof-title" className="h-section mt-4 text-brand-navy">
                    {starTrans.title[locale]}
                  </h2>
                  <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      { k: home.proofNumbers.start[locale], v: home.proofNumbers.startBody[locale] },
                      { k: home.proofNumbers.golive[locale], v: home.proofNumbers.goliveBody[locale] },
                      ...starTrans.results.map((r) => ({ k: r.period[locale], v: r.body[locale] })),
                    ].map((step, i) => (
                      <li key={step.k} className="relative border-s-2 border-white/10 ps-4">
                        <span
                          className={cn(
                            "absolute -start-[7px] top-1 h-3 w-3 rounded-full",
                            i === 0 ? "bg-white/40" : "bg-brand-orange-dark",
                          )}
                          aria-hidden
                        />
                        <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal">{step.k}</p>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.v}</p>
                      </li>
                    ))}
                  </ol>
                </div>
                <HeroArt a={art.transformerPlant} locale={locale} className="mx-auto w-full max-w-sm" />
              </div>
              <dl className="grid grid-cols-1 border-t border-white/[0.07] sm:grid-cols-3">
                {[
                  { value: 80, prefix: "−", suffix: "%", label: home.stats.planning[locale] },
                  { value: 8, label: home.stats.weeks[locale] },
                  { value: 60, prefix: "<", suffix: "s", label: home.proofNumbers.schedule[locale] },
                ].map((m) => (
                  <div key={m.label} className="flex flex-col border-white/[0.07] px-6 py-6 sm:border-e sm:last:border-e-0">
                    <dt className="order-2 mt-1 text-sm text-muted-foreground">{m.label}</dt>
                    <dd className="order-1 font-display text-4xl font-semibold text-brand-navy" dir="ltr">
                      <CountUp value={m.value} prefix={m.prefix} suffix={m.suffix} locale={locale} />
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] px-6 py-4">
                <p className="font-mono text-xs text-white/60">
                  {home.proofNumbers.team[locale]}: 55+ · {home.stats.erp[locale]} — 24 · {home.stats.years[locale]}
                </p>
                <Link
                  href={href(locale, `/case-studies/${starTrans.slug}`)}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-brand-orange hover:underline"
                >
                  {home.proofNumbers.read[locale]}
                  <ArrowRight className="btn-icon h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* 5 · START WHERE IT HURTS – pick a department, see its pains and where to start. */}
      <section className="section">
        <div className="container">
          <SectionHeading title={home.suites.title[locale]} lead={home.suites.lead[locale]} />
          <div className="mt-12">
            <DepartmentPicker
              departments={picker}
              labels={{
                pains: home.picker.pains[locale],
                solutions: home.picker.solutions[locale],
                seeAll: home.picker.seeAll[locale],
                tablist: home.picker.tablist[locale],
                book: dict.cta.bookDemoShort,
                proposal: dict.proposal.roadmap,
                proposalCta: dict.proposal.cta,
              }}
            />
          </div>
        </div>
      </section>

      {/* 6 · TRY IT – savings calculator and free tools, no sign-up. */}
      <section className="section border-t border-white/[0.06]" id="try">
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
                  className="card-dark lift group flex h-full items-start justify-between gap-4 p-5"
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

      {/* 7 · HOW WE WORK – Consult / Build / Integrate. */}
      <section className="section" id="services">
        <div className="container">
          <SectionHeading
            eyebrow={home.services.eyebrow[locale]}
            title={home.services.title[locale]}
            lead={home.services.lead[locale]}
          />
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

      {/* 8 · NOTES FROM THE FACTORY FLOOR – the latest articles. */}
      <section className="section border-t border-white/[0.06]">
        <div className="container">
          <SectionHeading title={home.cases.title[locale]} lead={home.cases.lead[locale]} />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {posts.map((p) => (
              <Link
                key={p.slug}
                href={href(locale, `/blog/${p.slug}`)}
                className="card-dark lift group flex flex-col overflow-hidden"
              >
                {postCover(p) ? (
                  <CardArt a={postCover(p)} />
                ) : (
                  <span
                    className="hero-bg relative grid aspect-[16/10] place-items-center border-b border-white/[0.06] text-brand-orange"
                    aria-hidden
                  >
                    <FileText className="h-7 w-7" />
                  </span>
                )}
                <span className="flex flex-1 flex-col p-6">
                  <span className="eyebrow">{p.category[locale]}</span>
                  <span className="mt-3 text-lg font-bold leading-snug text-brand-navy">{p.title[locale]}</span>
                  <span className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">{p.excerpt[locale]}</span>
                  <span className="mt-4 font-mono text-xs text-muted-foreground">{formatDate(p.publishedAt, locale)}</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="secondary">
              <Link href={href(locale, "/blog")}>
                {dict.nav.blog}
                <ArrowRight className="btn-icon" />
              </Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href={href(locale, "/case-studies")}>{home.cases.cta[locale]}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* PROOF – logos and approved testimonials; renders nothing until data exists (content/proof.ts). */}
      <ProofStrip locale={locale} />

      {/* COMPLIANCE DEADLINES – from catalog/compliance.ts */}
      <ComplianceBand locale={locale} dict={dict} />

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

/** The planning week drawn twice on a Sunday–Thursday axis: by hand, then with IPE. */
function WeekCompare({ locale }: { locale: Locale }) {
  const w = home.week;
  const tone = {
    muted: "bg-[#1E2A3F] text-white/85",
    alert: "plan-down text-white",
    hot: "bg-[#F7923A] text-ink",
    calm: "bg-[#24508F] text-white",
  } as const;
  const rows = [
    { label: w.today[locale], blocks: w.todayBlocks },
    { label: w.ipe[locale], blocks: w.ipeBlocks },
  ];
  return (
    <figure className="card-dark mt-14 p-5 md:p-7">
      <div className="grid grid-cols-[6.5rem_1fr] gap-x-4 sm:grid-cols-[8rem_1fr]">
        <span />
        <div className="grid grid-cols-5 font-mono text-[11px] text-white/60" dir="ltr">
          {w.days[locale].map((d) => (
            <span key={d} className="border-s border-white/[0.08] ps-2">
              {d}
            </span>
          ))}
        </div>
        {rows.map((r, ri) => (
          <div key={r.label} className="contents">
            <p className={cn("flex items-center py-3 text-sm font-semibold", ri ? "text-brand-orange" : "text-white/80")}>
              {r.label}
            </p>
            <div className="relative my-3 h-12" dir="ltr">
              <div className="absolute inset-0 grid grid-cols-5" aria-hidden>
                {w.days[locale].map((d) => (
                  <span key={d} className="border-s border-white/[0.06]" />
                ))}
              </div>
              {r.blocks.map((b) => (
                <span
                  key={b.label.en}
                  className={cn(
                    "absolute inset-y-1 flex items-center overflow-hidden rounded-md px-2 text-[11px] font-semibold leading-tight sm:text-xs",
                    tone[b.tone as keyof typeof tone],
                  )}
                  style={{ left: `calc(${b.start * 20}% + 2px)`, width: `calc(${b.len * 20}% - 4px)` }}
                  title={b.label[locale]}
                >
                  <span className="truncate" dir={locale === "ar" ? "rtl" : "ltr"}>
                    {b.label[locale]}
                  </span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden />
        {w.legend[locale]}
      </figcaption>
    </figure>
  );
}
