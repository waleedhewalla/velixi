"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, Zap } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

/**
 * Live plan board – VELIXI's signature hero element.
 *
 * A sample week on four work centres. "Simulate a breakdown" takes one machine
 * down; the board re-plans and the bars slide to their new slots. Sample data,
 * labelled as such; nothing here is a measured result. Runs once by itself when
 * it scrolls into view (not with reduced motion), then the visitor drives it.
 */

type Job = { id: string; row: number; start: number; len: number; hot?: boolean };

// Ten half-day slots across a Sunday–Thursday week.
const PLAN: Job[] = [
  { id: "J-101", row: 0, start: 0, len: 3 },
  { id: "J-102", row: 0, start: 3, len: 3, hot: true },
  { id: "J-103", row: 0, start: 6, len: 3 },
  { id: "J-104", row: 1, start: 0, len: 2 },
  { id: "J-105", row: 1, start: 2, len: 3, hot: true },
  { id: "J-106", row: 1, start: 5, len: 3 },
  { id: "J-107", row: 2, start: 1, len: 3 },
  { id: "J-108", row: 2, start: 4, len: 3 },
  { id: "J-109", row: 2, start: 7, len: 3 },
  { id: "J-110", row: 3, start: 2, len: 2 },
  { id: "J-111", row: 3, start: 5, len: 2 },
  { id: "J-112", row: 3, start: 8, len: 2 },
];
// After work centre 2 goes down (slots 2–6): a feasible re-plan.
const REPLAN: Job[] = [
  { id: "J-101", row: 0, start: 0, len: 3 },
  { id: "J-102", row: 0, start: 3, len: 3, hot: true },
  { id: "J-103", row: 2, start: 7, len: 3 },
  { id: "J-104", row: 1, start: 0, len: 2 },
  { id: "J-105", row: 0, start: 6, len: 3, hot: true },
  { id: "J-106", row: 1, start: 6, len: 3 },
  { id: "J-107", row: 2, start: 1, len: 3 },
  { id: "J-108", row: 2, start: 4, len: 3 },
  { id: "J-109", row: 3, start: 3, len: 3 },
  { id: "J-110", row: 3, start: 1, len: 2 },
  { id: "J-111", row: 3, start: 6, len: 2 },
  { id: "J-112", row: 3, start: 8, len: 2 },
];
const DOWN = { row: 1, start: 2, len: 4 };
const moved = REPLAN.filter((j) => {
  const a = PLAN.find((p) => p.id === j.id)!;
  return a.row !== j.row || a.start !== j.start;
}).length;

const T = {
  en: {
    title: "Live plan",
    week: "Sample week",
    rows: ["Cutting", "Welding", "Assembly", "Test bay"],
    days: ["Sun", "Mon", "Tue", "Wed", "Thu"],
    down: "Down",
    simulate: "Simulate a breakdown",
    reset: "Reset",
    ok: "Plan feasible",
    alert: "Welding line down",
    working: "Re-planning…",
    done: (n: number) => `Re-planned: ${n} jobs moved, priority orders kept on time`,
    note: "Illustration with sample data",
    label: "Sample production schedule for four work centres across one week",
  },
  ar: {
    title: "الخطة المباشرة",
    week: "أسبوع تجريبي",
    rows: ["القص", "اللحام", "التجميع", "محطة الاختبار"],
    days: ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس"],
    down: "متوقفة",
    simulate: "حاكِ توقف ماكينة",
    reset: "إعادة",
    ok: "الخطة قابلة للتنفيذ",
    alert: "خط اللحام متوقف",
    working: "جارٍ إعادة التخطيط…",
    done: (n: number) => `أُعيد التخطيط: نُقلت ${n} أوامر، والطلبات العاجلة في موعدها`,
    note: "توضيح ببيانات تجريبية",
    label: "جدول إنتاج تجريبي لأربعة مراكز عمل خلال أسبوع",
  },
} as const;

type Phase = "plan" | "down" | "replanned";
const ROW_H = 44;

export function LivePlanBoard({ locale }: { locale: Locale }) {
  const t = T[locale];
  const [phase, setPhase] = useState<Phase>("plan");
  const ref = useRef<HTMLDivElement>(null);
  const played = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const run = () => {
    clearTimeout(timer.current);
    setPhase("down");
    timer.current = setTimeout(() => setPhase("replanned"), 1100);
  };
  const reset = () => {
    clearTimeout(timer.current);
    setPhase("plan");
  };

  // Autoplay once when visible (skipped with reduced motion).
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !played.current) {
          played.current = true;
          timer.current = setTimeout(run, 1800);
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer.current);
    };
  }, []);

  const jobs = phase === "replanned" ? REPLAN : PLAN;
  const status = phase === "plan" ? t.ok : phase === "down" ? t.working : t.done(moved);

  return (
    <div
      ref={ref}
      className="signal-edge overflow-hidden rounded-xl border border-white/10 bg-[#0C1626]/90 shadow-[0_30px_80px_-30px_rgb(0_0_0_/_0.8)] backdrop-blur"
    >
      {/* Console header */}
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3">
        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-signal">
          <span
            className={cn("h-2 w-2 rounded-full", phase === "down" ? "animate-pulse bg-[#FF6B5B]" : "bg-[#6FD69A]")}
            aria-hidden
          />
          {t.title}
          <span className="text-white/60 normal-case tracking-normal">· {t.week}</span>
        </p>
        {phase === "down" ? (
          <span className="rounded bg-[#B4232C] px-2 py-0.5 text-xs font-semibold text-white">{t.alert}</span>
        ) : null}
      </div>

      {/* Board */}
      <div className="px-4 pb-4 pt-3" role="img" aria-label={t.label}>
        <div className="flex">
          <ul className="w-24 shrink-0 text-xs text-white/70 sm:w-28" aria-hidden>
            <li className="h-6" />
            {t.rows.map((r, i) => (
              <li
                key={r}
                className={cn("flex items-center gap-1.5", phase !== "plan" && i === DOWN.row && "text-[#FF8A7A]")}
                style={{ height: ROW_H }}
              >
                {r}
              </li>
            ))}
          </ul>
          <div className="relative min-w-0 flex-1" dir="ltr" aria-hidden>
            {/* Day header */}
            <div className="grid h-6 grid-cols-5 font-mono text-[11px] text-white/60">
              {t.days.map((d) => (
                <span key={d} className="border-s border-white/[0.06] ps-1.5">
                  {d}
                </span>
              ))}
            </div>
            {/* Track */}
            <div className="relative" style={{ height: ROW_H * 4 }}>
              <div className="absolute inset-0 grid grid-cols-5">
                {t.days.map((d) => (
                  <span key={d} className="border-s border-white/[0.06]" />
                ))}
              </div>
              {[0, 1, 2, 3].map((r) => (
                <span key={r} className="absolute inset-x-0 border-t border-white/[0.05]" style={{ top: r * ROW_H }} />
              ))}
              {/* Downtime block */}
              <div
                className={cn(
                  "plan-down absolute flex items-center justify-center rounded-md text-[11px] font-semibold text-white transition-opacity duration-300",
                  phase === "plan" ? "opacity-0" : "opacity-100",
                )}
                style={{ top: DOWN.row * ROW_H + 6, height: ROW_H - 12, left: `${DOWN.start * 10}%`, width: `${DOWN.len * 10}%` }}
              >
                {t.down}
              </div>
              {jobs.map((j) => (
                <div
                  key={j.id}
                  className={cn(
                    "plan-bar absolute flex items-center rounded-md px-1.5 font-mono text-[10px] font-semibold sm:text-[11px]",
                    j.hot ? "bg-[#F7923A] text-ink" : "bg-[#2A5FC2] text-white",
                    phase === "down" && "opacity-60",
                  )}
                  style={{
                    top: j.row * ROW_H + 6,
                    height: ROW_H - 12,
                    left: `calc(${j.start * 10}% + 2px)`,
                    width: `calc(${j.len * 10}% - 4px)`,
                  }}
                >
                  <span className="truncate">
                    <span className="hidden sm:inline">J-</span>
                    {j.id.slice(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer: status + control */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] px-4 py-3">
        <p className="min-h-[1.25rem] text-sm text-white/85" aria-live="polite">
          {status}
        </p>
        {phase === "replanned" ? (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-sm font-semibold text-white hover:border-white/50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden />
            {t.reset}
          </button>
        ) : (
          <button
            type="button"
            onClick={run}
            disabled={phase === "down"}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#F7923A] px-3 py-1.5 text-sm font-semibold text-ink hover:bg-[#FFA053] disabled:opacity-60"
          >
            <Zap className="h-4 w-4" aria-hidden />
            {t.simulate}
          </button>
        )}
      </div>
      <p className="border-t border-white/[0.05] px-4 py-2 font-mono text-[11px] text-white/60">{t.note}</p>
    </div>
  );
}
