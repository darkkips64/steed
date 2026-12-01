import { formatShortDate } from "../lib/dates";
import type { DayPlan } from "../types";

interface Props {
  plans: DayPlan[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
}

export function RoadmapView({ plans, selectedDate, onSelectDate }: Props) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-8 sm:py-9">
      <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-indigo-400">
        Roadmap
      </span>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
        1 – 11 December 2026
      </h1>
      <p className="mt-2 text-sm text-zinc-400">
        The whole plan at a glance. Click a day to open it in Today&apos;s Mission.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {plans.map((plan) => {
          const done = plan.tasks.filter((task) => task.completed).length;
          const percent = plan.tasks.length ? (done / plan.tasks.length) * 100 : 0;
          const isSelected = plan.date === selectedDate;

          return (
            <button
              key={plan.date}
              type="button"
              onClick={() => onSelectDate(plan.date)}
              className={`rounded-2xl border p-5 text-left transition ${
                isSelected
                  ? "border-indigo-500/60 bg-indigo-500/[0.07]"
                  : "border-zinc-800/80 bg-zinc-900/30 hover:border-zinc-700 hover:bg-zinc-900/60"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs tracking-wide text-zinc-400">
                  {formatShortDate(plan.date)}
                </span>
                {plan.exam_alert && (
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-amber-300">
                    EXAM · {plan.exam_alert.paper}
                  </span>
                )}
              </div>

              <h2 className="mt-2 text-[15px] font-semibold leading-snug text-zinc-100">
                {plan.title}
              </h2>

              <ul className="mt-3 space-y-1.5">
                {plan.tasks.map((task) => (
                  <li
                    key={task.id}
                    className="flex items-start gap-2 text-[13px] leading-snug text-zinc-400"
                  >
                    <span
                      className={
                        task.completed ? "text-emerald-400" : "text-zinc-600"
                      }
                    >
                      {task.completed ? "✓" : "•"}
                    </span>
                    <span className={task.completed ? "text-zinc-600 line-through" : ""}>
                      {task.title}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex items-center gap-3">
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-emerald-400 transition-all duration-300"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="text-[11px] text-zinc-500">
                  {done}/{plan.tasks.length}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
