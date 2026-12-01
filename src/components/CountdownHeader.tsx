import { useEffect, useMemo, useState } from "react";
import type { Exam } from "../types";

export type View = "today" | "roadmap" | "syllabus";

interface Props {
  exams: Exam[];
  view: View;
  onViewChange: (view: View) => void;
}

const TABS: { id: View; label: string }[] = [
  { id: "today", label: "Today" },
  { id: "roadmap", label: "Roadmap" },
  { id: "syllabus", label: "Syllabus" },
];

const pad = (value: number) => String(value).padStart(2, "0");

export function CountdownHeader({ exams, view, onViewChange }: Props) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const next = useMemo(() => {
    return exams
      .map((exam) => ({ ...exam, time: new Date(exam.starts_at).getTime() }))
      .filter((exam) => Number.isFinite(exam.time) && exam.time > now)
      .sort((a, b) => a.time - b.time)[0];
  }, [exams, now]);

  const remaining = next ? Math.max(0, next.time - now) : 0;
  const days = Math.floor(remaining / 86_400_000);
  const hours = Math.floor((remaining % 86_400_000) / 3_600_000);
  const minutes = Math.floor((remaining % 3_600_000) / 60_000);
  const seconds = Math.floor((remaining % 60_000) / 1000);

  return (
    <header className="shrink-0 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3 sm:gap-x-8 sm:px-8 sm:py-4">
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-indigo-400 to-emerald-400 text-base font-black text-zinc-950 shadow-lg shadow-indigo-500/20">
            S
          </div>
          <div>
            <div className="text-sm font-bold tracking-[0.25em] text-zinc-100">
              STEED
            </div>
            <div className="hidden text-xs text-zinc-500 sm:block">
              Daily focus guide · 1–11 December 2026
            </div>
          </div>
        </div>

        {next ? (
          <div className="flex items-center gap-2 rounded-xl border border-amber-500/25 bg-amber-500/[0.07] px-3 py-2 sm:gap-4 sm:px-4 sm:py-2.5">
            <div className="min-w-0 sm:min-w-[130px]">
              <div className="text-[10px] font-semibold tracking-widest text-amber-400">
                NEXT PAPER
              </div>
              <div className="text-sm font-semibold text-amber-50">{next.label}</div>
            </div>
            <div className="font-mono text-base font-semibold tabular-nums text-amber-200 sm:text-xl">
              {days}d <span className="text-amber-400/70">{pad(hours)}h</span>{" "}
              <span className="text-amber-400/70">{pad(minutes)}m</span>{" "}
              <span className="text-amber-400/70">{pad(seconds)}s</span>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] px-4 py-2.5 text-sm font-semibold text-emerald-300">
            All papers complete — nicely done.
          </div>
        )}

        <nav className="flex items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-900/70 p-1">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onViewChange(tab.id)}
              className={`rounded-lg px-3 py-2 text-xs font-medium transition sm:px-4 sm:text-sm ${
                view === tab.id
                  ? "bg-zinc-100 text-zinc-950 shadow-sm"
                  : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
