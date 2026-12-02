import { describe, expect, it } from "vitest";
import { buildFlow, flowChip } from "../../lib/v2/flow-state";
import type { FlowAnswers } from "../../lib/v2/flow-state";
import { buildReportV2 } from "../../lib/v2/report";
import { computeRadar } from "../../lib/v2/scoring/radar";
import { ANANYA_ANSWERS, ANANYA_FLOW } from "../../lib/v2/fixtures";
import { ANANYA_FP } from "../../lib/v2/fp/fixtures";
import type { RadarScores } from "../../lib/v2/types";

const radar = computeRadar(ANANYA_ANSWERS);
const base = { name: "Ananya", dateISO: "2026-12-02", answers: ANANYA_ANSWERS };
const flow = (a: FlowAnswers, extra: Partial<Parameters<typeof buildFlow>[0]> = {}) =>
  buildFlow({ answers: a, radar, ...extra });

describe("flow zone and the Part 3 cross-check", () => {
  it("maps FL1 to the six dimensions", () => {
    expect(flow({ FL1: "a" })?.zone?.dim).toBe("analytical");
    expect(flow({ FL1: "f" })?.zone?.dim).toBe("entrepreneurial");
  });
  it("confirms a zone the student also reacted well to, flags one they were drained by", () => {
    const r = { ...radar, creative: 10, analytical: 0, people: 4 } as RadarScores;
    expect(buildFlow({ answers: { FL1: "b" }, radar: r })?.zone?.check).toBe("confirmed");
    const mixed = buildFlow({ answers: { FL1: "a" }, radar: r });
    expect(mixed?.zone?.check).toBe("mixed");
    expect(mixed?.coach.length).toBe(1);
    expect(buildFlow({ answers: { FL1: "d" }, radar: r })?.zone?.check).toBe("none");
  });
  it("gives no zone when FL1 is 'can't remember', and says so", () => {
    const f = flow({ FL1: "g", FL2: "a", FL3: "e", FL4: "a" })!;
    expect(f.noFlow).toBe(true);
    expect(f.zone).toBeNull();
    expect(f.activityName).toBe("your best subject");
    expect(f.nextStep).toMatch(/two different worlds/);
  });
  it("returns nothing until FL1 or FL3 is answered", () => {
    expect(flow({})).toBeNull();
    expect(flow({ FL2: "a", FL5: "b" })).toBeNull();
  });
});

describe("course and activity states", () => {
  it("reads FL3 and FL4 as map states", () => {
    const f = flow({ FL1: "b", FL3: "e", FL4: "a" })!;
    expect(f.course?.state).toBe("boredom");
    expect(f.activity?.state).toBe("flow");
    expect(f.caption).toBe("Same person, different challenge. Your course is too easy for you; making things is just hard enough.");
  });
  it("captions two matching states as one place on the map", () => {
    expect(flow({ FL1: "b", FL3: "a", FL4: "a" })?.caption).toMatch(/same place on the map/);
  });
  it("puts the activity step first when it is in flow or arousal, else the course", () => {
    expect(flow({ FL1: "b", FL3: "e", FL4: "a" })?.nextStep).toMatch(/^Protect your time for making things/);
    expect(flow({ FL1: "b", FL3: "e", FL4: "b" })?.nextStep).toMatch(/^You're climbing at making things/);
    expect(flow({ FL1: "b", FL3: "e", FL4: "d" })?.nextStep).toMatch(/^Your course: it's too easy/);
  });
  it("sends a gap disagreement to the coach", () => {
    const f = flow({ FL1: "b", FL3: "c" }, { gaps: ["clarity"] })!;
    expect(f.coach.some((c) => /skill gap/.test(c))).toBe(true);
    expect(flow({ FL1: "b", FL3: "c" }, { gaps: ["skill"] })!.coach).toHaveLength(0);
  });
});

describe("flow trigger against the Structure result", () => {
  it("shows a tension when 'own way' meets a Structured result", () => {
    const f = flow({ FL1: "b", FL2: "d" }, { structure: { band: "Lean", side: "Structured" } })!;
    expect(f.trigger?.note).toMatch(/pulls two ways/);
    expect(f.coach.length).toBe(1);
  });
  it("shows a match when 'own way' meets an Open-ended result", () => {
    const f = flow({ FL1: "b", FL2: "d" }, { structure: { band: "Lean", side: "Open-ended" } })!;
    expect(f.trigger?.note).toBe("This matches your Lean Open-ended structure.");
  });
  it("adds no note for the other triggers", () => {
    expect(flow({ FL1: "b", FL2: "a" }, { structure: { band: "Lean", side: "Structured" } })?.trigger?.note).toBeNull();
  });
});

describe("We feel, growth tip and chips", () => {
  it("prefers the course-state line, then the path-versus-zone check", () => {
    expect(flow({ FL1: "b", FL3: "e" })?.weFeel).toMatch(/challenge gap, not a talent gap/);
    expect(flow({ FL1: "b", FL3: "c" })?.weFeel).toMatch(/not a verdict on you/);
    expect(flow({ FL1: "b", FL3: "d" }, { pathDims: ["analytical", "practical"] })?.weFeel)
      .toBe("Your flow lives in making things, but your chosen path runs on analytical. Worth checking before you commit.");
    expect(flow({ FL1: "b", FL3: "d" }, { pathDims: ["analytical", "creative"] })?.weFeel).toBeNull();
  });
  it("gives one growth tip from FL5", () => {
    expect(flow({ FL1: "b", FL5: "a" })?.growthTip).toBe("You break hard things down. That's the habit flow is built on.");
    expect(flow({ FL1: "b" })?.growthTip).toBeNull();
  });
  it("grades a career strong, some or low by where the flow dimension sits in its two dimensions", () => {
    expect(flowChip("creative", ["creative", "people"])).toBe("strong");
    expect(flowChip("creative", ["people", "creative"])).toBe("some");
    expect(flowChip("creative", ["analytical", "practical"])).toBe("low");
    expect(flowChip(null, ["creative", "people"])).toBeNull();
  });
});

describe("report with the flow answers", () => {
  it("has no flow page and no chips without the answers (older sessions keep working)", () => {
    const r = buildReportV2(base);
    expect(r.flow).toBeNull();
    expect(r.cards?.every((c) => c.flow === undefined)).toBe(true);
    expect(r.nextSteps.flow).toBeUndefined();
  });
  it("adds the page, a chip on every card, one growth tip and one next step", () => {
    const plain = buildReportV2({ ...base, fp: ANANYA_FP });
    const r = buildReportV2({ ...base, fp: ANANYA_FP, flowAnswers: ANANYA_FLOW });
    expect(r.flow?.zone?.dim).toBe("creative");
    expect(r.cards?.every((c) => c.flow !== undefined)).toBe(true);
    expect(r.growthTips).toHaveLength(plain.growthTips.length + 1);
    expect(r.nextSteps.flow).toMatch(/Protect your time for making things/);
  });
  it("builds the flow page from the answers the test collects (FL1 to FL5), with no extra input", () => {
    const answers = { ...ANANYA_ANSWERS, FL1: ["b" as const], FL2: ["a" as const], FL3: ["e" as const], FL4: ["a" as const], FL5: ["a" as const] };
    const r = buildReportV2({ name: "Ananya", dateISO: "2026-12-02", answers });
    expect(r.flow?.zone?.dim).toBe("creative");
    expect(r.flow?.course?.state).toBe("boredom");
    expect(r.cards?.every((c) => c.flow !== undefined)).toBe(true);
  });
  it("shows the page for a student with no recent flow (FL1 = g)", () => {
    const answers = { ...ANANYA_ANSWERS, FL1: ["g" as const], FL2: ["c" as const], FL3: ["d" as const], FL4: ["a" as const] };
    const f = buildReportV2({ name: "Ananya", dateISO: "2026-12-02", answers }).flow;
    expect(f?.noFlow).toBe(true);
    expect(f?.zone).toBeNull();
    expect(f?.activityName).toBe("your best subject");
  });
  it("never changes a fit percentage or the card order", () => {
    const plain = buildReportV2({ ...base, fp: ANANYA_FP });
    const r = buildReportV2({ ...base, fp: ANANYA_FP, flowAnswers: ANANYA_FLOW });
    expect(r.cards?.map((c) => [c.career, c.fit])).toEqual(plain.cards?.map((c) => [c.career, c.fit]));
  });
});

describe("report copy", () => {
  it("has no em dash in any line the student reads", () => {
    const seen: string[] = [];
    const walk = (v: unknown) => {
      if (typeof v === "string") seen.push(v);
      else if (Array.isArray(v)) v.forEach(walk);
      else if (v && typeof v === "object") Object.values(v).forEach(walk);
    };
    const eng = { ...ANANYA_ANSWERS, Q0: ["a" as const], C1: ["a" as const] };
    for (const answers of [ANANYA_ANSWERS, eng, {}]) {
      for (const flowAnswers of [ANANYA_FLOW, undefined]) {
        walk(buildReportV2({ name: "Ananya", dateISO: "2026-12-02", answers, fp: ANANYA_FP, flowAnswers, discipline: "tech_cs", course: "btech_cse" }));
      }
    }
    expect(seen.length).toBeGreaterThan(50);
    expect(seen.filter((t) => t.includes("—"))).toEqual([]);
  });
});
