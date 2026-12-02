"use client";

import { Activity, Check, Map, TrendingUp, Waves } from "lucide-react";
import {
  FLOW_FOOTER, FLOW_GRID, FLOW_GRID_CHALLENGE, FLOW_GRID_SKILL, FLOW_NO_FLOW_LINE,
} from "@/lib/v2/flow-state";
import type { FlowReport, FlowStateCard } from "@/lib/v2/flow-state";
import { DIM_LABELS } from "@/lib/v2/types";

function Header({ icon: Icon, children }: { icon: typeof Waves; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="size-6 rounded-full bg-electric-tint flex items-center justify-center text-electric">
        <Icon className="size-3.5" strokeWidth={3} />
      </div>
      <h2 className="text-[13px] font-black tracking-widest text-ink-700 uppercase">{children}</h2>
    </div>
  );
}

const CHECK_LABEL: Record<"confirmed" | "mixed", string> = {
  confirmed: "Confirmed by your reactions",
  mixed: "Mixed signal: we'll look at it together",
};

function Dot({ n, tone }: { n: 1 | 2; tone: "course" | "activity" }) {
  return (
    <span
      className={`size-4 rounded-full bg-white text-[10px] font-black flex items-center justify-center ${tone === "activity" ? "text-electric" : "text-ink-600"}`}
    >
      {n}
    </span>
  );
}

/** The 3 by 3 challenge and skill grid, with the course and the flow activity placed on it. */
function FlowMap({ f }: { f: FlowReport }) {
  const here = (state: string) => ({
    course: f.course?.state === state,
    activity: f.activity?.state === state,
  });
  return (
    <div className="flex gap-2.5">
      <div className="flex flex-col justify-between w-12 sm:w-16 pt-6 pb-10 text-right text-[11px] text-ink-500 shrink-0">
        {FLOW_GRID_CHALLENGE.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
      <div className="flex-1 min-w-0 flex flex-col gap-1.5">
        <span className="text-[10px] font-mono font-bold tracking-widest text-ink-500 uppercase">How big the challenge</span>
        <div className="grid grid-cols-3 gap-1.5">
          {FLOW_GRID.flat().map((cell) => {
            const h = cell.state ? here(cell.state) : { course: false, activity: false };
            const isFlow = cell.key === "flow";
            const stress = cell.key === "anxiety" || cell.key === "worry";
            const tone = isFlow
              ? "bg-[#dbe7fb] text-electric"
              : stress
                ? "bg-[#fdf1e7] text-[#9a4a0b]"
                : cell.state === "apathy" || cell.state === "boredom" || cell.key === "relaxation"
                  ? "bg-[#eef0f4] text-ink-500"
                  : "bg-white border border-line text-ink-600";
            const ring = h.activity ? "ring-2 ring-electric" : h.course ? "ring-2 ring-ink-500" : "";
            return (
              <div
                key={cell.key}
                className={`rounded-[10px] min-h-[64px] sm:min-h-[84px] p-2 sm:p-2.5 flex flex-col justify-between gap-1 text-[12px] sm:text-[13px] font-bold ${tone} ${ring}`}
              >
                <span>{cell.label}</span>
                <span className="flex flex-col items-start gap-1">
                  {h.course && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-600 text-white text-[10px] sm:text-[11px] font-bold pl-1 pr-2 py-0.5">
                      <Dot n={1} tone="course" />
                      Your course
                    </span>
                  )}
                  {h.activity && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-electric text-white text-[10px] sm:text-[11px] font-bold pl-1 pr-2 py-0.5">
                      <Dot n={2} tone="activity" />
                      <span className="truncate max-w-[110px]">{f.zone ? f.zone.title : "Best subject"}</span>
                    </span>
                  )}
                </span>
              </div>
            );
          })}
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-[11px] text-ink-500 text-center">
          {FLOW_GRID_SKILL.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
        <span className="text-[10px] font-mono font-bold tracking-widest text-ink-500 uppercase text-right">Your skill →</span>
      </div>
    </div>
  );
}

function Legend({ n, label, c, tone }: { n: 1 | 2; label: string; c: FlowStateCard; tone: "course" | "activity" }) {
  return (
    <div className="flex gap-2.5">
      <span
        className={`size-5 rounded-full text-white text-[11px] font-black flex items-center justify-center shrink-0 ${tone === "activity" ? "bg-electric" : "bg-ink-600"}`}
      >
        {n}
      </span>
      <div className="space-y-0.5">
        <div className="text-[10px] font-mono font-bold tracking-wider text-ink-500 uppercase">{label}</div>
        <div className={`text-[15px] font-extrabold capitalize ${tone === "activity" ? "text-electric" : "text-ink-700"}`}>{c.state}</div>
        <div className="text-[12.5px] text-ink-600 leading-snug">&ldquo;{c.quote}&rdquo;</div>
      </div>
    </div>
  );
}

function StretchCard({ n, c, tone }: { n: 1 | 2; c: FlowStateCard; tone: "course" | "activity" }) {
  const warm = c.state === "boredom" || c.state === "anxiety" || c.state === "apathy";
  return (
    <div className="rounded-[16px] border border-line bg-surface-subtle/60 p-5 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span
          className={`size-6 rounded-full text-white text-[11px] font-black flex items-center justify-center ${tone === "activity" ? "bg-electric" : "bg-ink-600"}`}
        >
          {n}
        </span>
        <span
          className={`text-[10px] font-mono font-black tracking-wider px-2 py-1 rounded-md ${warm ? "bg-[#fff3e6] text-[#9a4a0b]" : "bg-electric-tint text-electric"}`}
        >
          {c.tag}
        </span>
      </div>
      <h4 className="text-[17px] font-extrabold text-ink-700">{c.title}</h4>
      <p className="text-[13px] text-ink-600 leading-relaxed">{c.action}</p>
      <p className="text-[12.5px] text-ink-700 leading-relaxed">
        <span className="font-bold">{c.footLabel}:</span> {c.foot}
      </p>
    </div>
  );
}

/** The "Your Flow" page: where time disappears, how the course and that activity sit on the map, and what to do next. */
export function FlowPageView({ f }: { f: FlowReport }) {
  return (
    <div className="space-y-6 sm:space-y-8 pt-4 sm:pt-0">
      <section className="space-y-3">
        <Header icon={Waves}>Your flow</Header>
        <p className="text-[13.5px] text-ink-600 leading-relaxed max-w-2xl">
          Flow is when the challenge in front of you matches your skill, and time disappears. Here is where that
          happens for you, and whether your course is stretching you.
        </p>
      </section>

      <section className="grid sm:grid-cols-2 gap-4">
        <div className="rounded-[16px] border border-line bg-surface-subtle/60 p-5 space-y-2">
          {f.zone ? (
            <>
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[10px] font-mono font-bold tracking-widest text-ink-500 uppercase">Where you lose track of time</span>
                <span className="text-[10px] font-mono font-black tracking-wider text-electric bg-electric-tint px-2 py-1 rounded-md uppercase">
                  {DIM_LABELS[f.zone.dim]}
                </span>
              </div>
              <h3 className="text-[21px] font-black text-electric leading-tight">{f.zone.title}</h3>
              <p className="text-[13px] text-ink-600 leading-relaxed">{f.zone.line}</p>
              {f.zone.check !== "none" && (
                <div className={`flex items-center gap-1.5 text-[12px] font-bold ${f.zone.check === "confirmed" ? "text-electric" : "text-amber-700"}`}>
                  <Check className="size-3.5" strokeWidth={3} />
                  {CHECK_LABEL[f.zone.check]}
                </div>
              )}
            </>
          ) : (
            <>
              <span className="text-[10px] font-mono font-bold tracking-widest text-ink-500 uppercase">Where you lose track of time</span>
              <h3 className="text-[19px] font-black text-ink-700 leading-tight">Not found yet</h3>
              <p className="text-[13px] text-ink-600 leading-relaxed">{FLOW_NO_FLOW_LINE}</p>
            </>
          )}
        </div>

        {f.trigger && (
          <div className="rounded-[16px] border border-line bg-surface-subtle/60 p-5 space-y-2">
            <span className="text-[10px] font-mono font-bold tracking-widest text-ink-500 uppercase">What gets you there</span>
            <h3 className="text-[21px] font-black text-electric leading-tight">{f.trigger.title}</h3>
            <p className="text-[13px] text-ink-600 leading-relaxed">
              {f.trigger.line}
              {f.trigger.note ? ` ${f.trigger.note}` : ""}
            </p>
          </div>
        )}
      </section>

      {f.course && f.activity && (
        <section className="space-y-4">
          <Header icon={Map}>Your flow map</Header>
          <div className="rounded-[18px] border border-line bg-surface-subtle/60 p-4 sm:p-6 grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-6">
            <FlowMap f={f} />
            <div className="flex flex-col gap-4 lg:pt-6">
              <Legend n={1} label="Your course" c={f.course} tone="course" />
              <Legend n={2} label={f.zone ? "Your flow activity" : "Your best subject"} c={f.activity} tone="activity" />
              {f.caption && (
                <p className="pt-3 border-t border-line text-[13px] font-bold text-ink-700 leading-relaxed">{f.caption}</p>
              )}
            </div>
          </div>
        </section>
      )}

      {(f.course || f.activity) && (
        <section className="space-y-4">
          <Header icon={TrendingUp}>Your next stretch</Header>
          <div className={`grid gap-4 ${f.course && f.activity ? "sm:grid-cols-2" : ""}`}>
            {f.course && <StretchCard n={1} c={f.course} tone="course" />}
            {f.activity && <StretchCard n={2} c={f.activity} tone="activity" />}
          </div>
        </section>
      )}

      {f.coach.length > 0 && (
        <section className="rounded-[16px] border border-amber-200 bg-amber-50/60 p-4 space-y-2">
          <div className="flex items-center gap-2 text-[11px] font-mono font-black tracking-wider text-amber-700 uppercase">
            <Activity className="size-3.5" /> For your coach
          </div>
          <ul className="space-y-1.5">
            {f.coach.map((c) => (
              <li key={c} className="text-[12.5px] text-ink-600 leading-relaxed">{c}</li>
            ))}
          </ul>
        </section>
      )}

      <p className="pt-4 border-t border-line/60 text-[11.5px] text-ink-400 leading-relaxed">{FLOW_FOOTER}</p>
    </div>
  );
}
