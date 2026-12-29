"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";

// 404 copy (Arabic and English).
const copy = {
  ar: {
    tag: "خارج الخطة",
    title: "الصفحة غير موجودة",
    body: "الصفحة التي تبحث عنها غير موجودة أو تم نقلها.",
    home: "العودة للرئيسية",
  },
  en: {
    tag: "Off the plan",
    title: "Page not found",
    body: "The page you're looking for doesn't exist or has moved.",
    home: "Back to home",
  },
};

/** 404 content. `standalone` adds the logo when no site header surrounds it. */
export function NotFoundBody({ standalone = false }: { standalone?: boolean }) {
  const locale = usePathname()?.startsWith("/en") ? "en" : "ar";
  const c = copy[locale];
  return (
    <div className="relative isolate flex min-h-[70vh] items-center overflow-hidden py-24">
      <div className="plan-grid absolute inset-0 -z-10" aria-hidden />
      <div className="container">
        {standalone ? (
          <Link href={`/${locale}`} className="mb-12 inline-block">
            <Logo />
          </Link>
        ) : null}
        <p className="eyebrow">{c.tag}</p>
        <p className="mt-4 font-mono text-7xl font-semibold text-brand-orange">
          <span dir="ltr">404</span>
        </p>
        <h1 className="h-section mt-4 text-brand-navy">{c.title}</h1>
        <p className="mt-3 max-w-md text-muted-foreground">{c.body}</p>
        <Button asChild className="mt-8">
          <Link href={`/${locale}`}>{c.home}</Link>
        </Button>
      </div>
    </div>
  );
}
