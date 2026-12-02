// Roots & Routes "Your flow" module (spec: Flow Module doc, 1 Dec 2026).
// Five answers (FL1-FL5) become the report's Your Flow page plus four small edits elsewhere.
// Named flow-state.ts because lib/v2/flow.ts is already the test-screen flow.
//
// None of this touches the fit percentages. The flow chip sits beside them so the signal can be
// checked in a pilot before it ever moves a ranking. All copy is DRAFT, to be reviewed before launch.

import { DIM_LABELS } from "./types";
import type { RadarDim, RadarScores, SliderResult } from "./types";

export type FlowQuestionId = "FL1" | "FL2" | "FL3" | "FL4" | "FL5";
/** Option key per question: FL1 a-g, FL2 a-d, FL3/FL4 a-f, FL5 a-d. */
export type FlowAnswers = Partial<Record<FlowQuestionId, string>>;

export type FlowStateKey = "flow" | "arousal" | "anxiety" | "control" | "boredom" | "apathy";
export type FlowTriggerKey = "goal" | "feedback" | "challenge" | "own_way";
export type FlowCopingKey = "builder" | "learner" | "grinder" | "retreater";
export type FlowChip = "strong" | "some" | "low";

/** FL1 option → the six dimensions the report already uses. g = "can't remember". */
const FL1_DIM: Record<string, RadarDim | null> = {
  a: "analytical", b: "creative", c: "leadership", d: "people", e: "practical", f: "entrepreneurial", g: null,
};
const FL2_TRIGGER: Record<string, FlowTriggerKey> = { a: "goal", b: "feedback", c: "challenge", d: "own_way" };
const FL_STATE: Record<string, FlowStateKey> = {
  a: "flow", b: "arousal", c: "anxiety", d: "control", e: "boredom", f: "apathy",
};
const FL5_COPING: Record<string, FlowCopingKey> = { a: "builder", b: "learner", c: "grinder", d: "retreater" };

/** The 3x3 challenge/skill grid from the reel. Row = challenge (high to low), column = skill (low to high). */
export const FLOW_GRID: { key: string; label: string; state: FlowStateKey | null }[][] = [
  [{ key: "anxiety", label: "Anxiety", state: "anxiety" }, { key: "arousal", label: "Arousal", state: "arousal" }, { key: "flow", label: "Flow", state: "flow" }],
  [{ key: "worry", label: "Worry", state: null }, { key: "neutral", label: "Neutral", state: null }, { key: "control", label: "Control", state: "control" }],
  [{ key: "apathy", label: "Apathy", state: "apathy" }, { key: "boredom", label: "Boredom", state: "boredom" }, { key: "relaxation", label: "Relaxation", state: null }],
];
export const FLOW_GRID_CHALLENGE = ["High", "Average", "Low"];
export const FLOW_GRID_SKILL = ["Low", "Average", "High"];

// ---------------------------------------------------------------------------
// Copy tables
// ---------------------------------------------------------------------------

const ZONE: Record<RadarDim, { title: string; line: string; phrase: string; bring: string }> = {
  analytical: {
    title: "Cracking problems",
    line: "You lock in when there's a puzzle with a right answer at the end.",
    phrase: "cracking problems",
    bring: "which routes pay you to crack hard problems?",
  },
  creative: {
    title: "Making things",
    line: "You go quiet and fast when you're making something people will see.",
    phrase: "making things",
    bring: "which routes let you make things for people to see?",
  },
  leadership: {
    title: "Pulling a group together",
    line: "You come alive when a group needs someone to make it happen.",
    phrase: "pulling a group together",
    bring: "which routes put you in charge of getting a team over the line?",
  },
  people: {
    title: "Helping people",
    line: "Time disappears when you're helping someone through something real.",
    phrase: "helping people",
    bring: "which routes let you spend most of the day helping people?",
  },
  practical: {
    title: "Building and fixing",
    line: "You're at your best with your hands on the problem.",
    phrase: "building and fixing",
    bring: "which routes keep you hands-on, not behind a desk?",
  },
  entrepreneurial: {
    title: "Running your own thing",
    line: "You find flow when it's yours and the outcome is on you.",
    phrase: "running your own thing",
    bring: "which routes give you something of your own to run?",
  },
};

const TRIGGER: Record<FlowTriggerKey, { title: string; line: string }> = {
  goal: { title: "A clear finish line", line: "Show you what done looks like and you'll get there." },
  feedback: { title: "Quick feedback", line: "You need to see it working today, not at the end of term." },
  challenge: { title: "A real stretch", line: "Too easy loses you; just out of reach pulls you in." },
  own_way: { title: "Room to do it your way", line: "Give you the goal, not the steps." },
};

interface StateCopy {
  /** What the student said, as on the question. */
  quote: string;
  /** Short chip on the next-stretch card. */
  tag: string;
  title: string;
  /** The action line on the next-stretch card. */
  action: string;
  /** How the state reads in the caption, after "Your course is ...". */
  describe: string;
  /** What it means for the work-or-study conclusion. */
  forNext: string;
  /** The gap the First Principles part would name for this state; null when there is none. */
  gap: "skill" | "experience" | "clarity" | null;
}

const STATE: Record<FlowStateKey, StateCopy> = {
  flow: {
    quote: "It stretches me and I'm keeping up.",
    tag: "IN FLOW",
    title: "Protect it",
    action: "Build your week around this. It's the clearest signal in this report.",
    describe: "just hard enough",
    forNext: "protect it and go deeper",
    gap: null,
  },
  arousal: {
    quote: "It's exciting but a bit much.",
    tag: "NEARLY THERE",
    title: "Keep climbing",
    action: "You're climbing. Find one person a step ahead to practise with.",
    describe: "a stretch you're still catching up to",
    forNext: "keep going, with a mentor or regular practice",
    gap: "skill",
  },
  anxiety: {
    quote: "I'm out of my depth.",
    tag: "SKILL GAP",
    title: "Learn first",
    action: "Get help on the one topic holding you back before adding anything new.",
    describe: "more than you can handle right now",
    forNext: "learn first; study further only if the route needs a credential",
    gap: "skill",
  },
  control: {
    quote: "I'm comfortable. I can handle it.",
    tag: "READY FOR MORE",
    title: "Add stretch",
    action: "You've got this. Ask for a bigger piece of it.",
    describe: "comfortably in hand",
    forNext: "add stretch: a bigger role or a harder project",
    gap: "experience",
  },
  boredom: {
    quote: "It's easy enough that I'm bored.",
    tag: "CHALLENGE GAP",
    title: "Raise the challenge",
    action: "It's too easy. Take on one real project, a competition or an internship.",
    describe: "too easy for you",
    forNext: "build or work first; more study can wait",
    gap: "experience",
  },
  apathy: {
    quote: "I've switched off.",
    tag: "DIRECTION GAP",
    title: "Look elsewhere first",
    action: "This isn't pulling you. Look inside another world before you give it more time.",
    describe: "not pulling you at all",
    forNext: "look inside other worlds before committing",
    gap: "clarity",
  },
};

const COPING_TIP: Record<FlowCopingKey, string> = {
  builder: "You break hard things down. That's the habit flow is built on.",
  learner: "You find the right person to learn from. Make that a regular thing, not a rescue.",
  grinder: "Stress gets you through, but not into flow. Split the next hard thing into one-hour pieces.",
  retreater: "When it gets hard you go back to what's safe. Your flow is usually one step past that point.",
};

export const FLOW_FOOTER = "Flow answers describe the last few months, not fixed traits.";
export const FLOW_NO_FLOW_LINE =
  "We couldn't find your flow yet. That's common, and it's the most useful thing to work on.";
const NO_FLOW_STEP =
  "Run two small tests in two different worlds, and talk it through with a coach before any course decision.";

// ---------------------------------------------------------------------------
// Result
// ---------------------------------------------------------------------------

export interface FlowStateCard {
  state: FlowStateKey;
  /** Short chip, e.g. "CHALLENGE GAP". */
  tag: string;
  /** "Raise the challenge". */
  title: string;
  /** What the student said. */
  quote: string;
  action: string;
  /** For the course card: what it means for the work-or-study step. For the activity card: what to bring to the call. */
  footLabel: string;
  foot: string;
}

export interface FlowReport {
  /** True when FL1 was "I can't remember": the zone card gives way to a plain note. */
  noFlow: boolean;
  zone: {
    dim: RadarDim;
    title: string;
    line: string;
    /** "confirmed": the Part 3 reaction to the same dimension was positive. "mixed": it was drained. "none": neither. */
    check: "confirmed" | "mixed" | "none";
  } | null;
  trigger: { key: FlowTriggerKey; title: string; line: string; note: string | null } | null;
  course: FlowStateCard | null;
  /** The flow activity (FL4). With FL1 = g it is the student's best subject instead. */
  activity: FlowStateCard | null;
  /** What the activity is called in the report: "making things", or "your best subject". */
  activityName: string;
  caption: string | null;
  growthTip: string | null;
  /** One "We feel" line, when flow has something to say. */
  weFeel: string | null;
  /** The line for Your Next Steps. */
  nextStep: string | null;
  /** Things to raise with the coach. */
  coach: string[];
}

/** The "We feel" cards: the verdicts, with the Flow line in place of the third when there is one. Shared by the screen and the PDF. */
export function weFeelLines(
  verdicts: { id: string; line: string }[],
  flowLine: string | null | undefined,
): { id: string; line: string; flow?: boolean }[] {
  const lines: { id: string; line: string; flow?: boolean }[] = verdicts.map((v) => ({ id: v.id, line: v.line }));
  if (flowLine) lines.splice(Math.min(lines.length, 2), lines.length, { id: "FLOW", line: flowLine, flow: true });
  return lines.slice(0, 3);
}

/** The flow answers a student gave in the test (FL1 to FL5), or undefined when they gave none. */
export function flowFromAnswers(answers: Partial<Record<string, string[]>>): FlowAnswers | undefined {
  const out: FlowAnswers = {};
  for (const id of ["FL1", "FL2", "FL3", "FL4", "FL5"] as const) {
    const k = answers[id]?.[0];
    if (k) out[id] = k;
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

export function flowAnswered(a: FlowAnswers | undefined): a is FlowAnswers {
  return !!a && (a.FL1 !== undefined || a.FL3 !== undefined);
}

function card(key: FlowStateKey, footLabel: string, foot: string): FlowStateCard {
  const c = STATE[key];
  return { state: key, tag: c.tag, title: c.title, quote: c.quote, action: c.action, footLabel, foot };
}

/** Part 3 reactions are scored 10 / 6 / 4 / 0 per dimension (lib/v2/scoring/radar.ts). */
function checkAgainstReactions(dim: RadarDim, radar: RadarScores): "confirmed" | "mixed" | "none" {
  const r = radar[dim];
  if (r >= 6) return "confirmed";
  if (r === 0) return "mixed";
  return "none";
}

/** Flow chip for one career: Strong when the flow dimension is the career's top one, Some when second. */
export function flowChip(zoneDim: RadarDim | null | undefined, careerDims: [RadarDim, RadarDim]): FlowChip | null {
  if (!zoneDim) return null;
  if (careerDims[0] === zoneDim) return "strong";
  if (careerDims[1] === zoneDim) return "some";
  return "low";
}

export function buildFlow(input: {
  answers: FlowAnswers;
  radar: RadarScores;
  /** The Structure slider result, to set "Own way" beside it. */
  structure?: SliderResult;
  /** Dimensions of the career the report ranks first, for the "We feel" check. */
  pathDims?: [RadarDim, RadarDim];
  /** Gaps named in the First Principles part (credential, skill, experience, clarity). */
  gaps?: string[];
}): FlowReport | null {
  const { answers, radar, structure, pathDims, gaps } = input;
  if (!flowAnswered(answers)) return null;

  const coach: string[] = [];
  const dim = answers.FL1 !== undefined ? FL1_DIM[answers.FL1] ?? null : null;
  const noFlow = answers.FL1 === "g";

  const zone = dim
    ? { dim, title: ZONE[dim].title, line: ZONE[dim].line, check: checkAgainstReactions(dim, radar) }
    : null;
  if (zone?.check === "mixed") {
    coach.push(`You lose track of time on ${ZONE[zone.dim].phrase}, but your reaction to it in the test was drained. Ask what changes between the two.`);
  }

  // Flow trigger, set beside the Structure result.
  const tKey = answers.FL2 !== undefined ? FL2_TRIGGER[answers.FL2] : undefined;
  let trigger: FlowReport["trigger"] = null;
  if (tKey) {
    let note: string | null = null;
    if (tKey === "own_way" && structure?.side) {
      if (structure.side === "Structured") {
        note = `You like room to do it your way, but your Structure result leans ${structure.band === "Clearly" ? "clearly " : ""}Structured. That pulls two ways, so it's worth talking through.`;
        coach.push("You say you do best doing it your own way, yet your Structure result leans Structured. Ask which one shows up under pressure.");
      } else if (structure.side === "Open-ended") {
        note = `This matches your ${structure.band} Open-ended structure.`;
      }
    }
    trigger = { key: tKey, title: TRIGGER[tKey].title, line: TRIGGER[tKey].line, note };
  }

  const courseKey = answers.FL3 !== undefined ? FL_STATE[answers.FL3] : undefined;
  const actKey = answers.FL4 !== undefined ? FL_STATE[answers.FL4] : undefined;
  const activityName = zone ? ZONE[zone.dim].phrase : "your best subject";
  const bring = zone ? ZONE[zone.dim].bring : "which routes would let you go deeper into your best subject?";

  const course = courseKey ? card(courseKey, "For your next step", STATE[courseKey].forNext) : null;
  const activity = actKey ? card(actKey, "Bring to your call", bring) : null;

  // The course state against the gap the First Principles part found; a disagreement is for the coach.
  if (courseKey && gaps && gaps.length > 0) {
    const expected = STATE[courseKey].gap;
    if (expected && !gaps.includes(expected)) {
      coach.push(`Your course answer points to a ${expected} gap, but the gap check named ${gaps.join(" and ")}. Ask which one feels truer.`);
    }
  }

  // One caption under the map.
  let caption: string | null = null;
  if (courseKey && actKey) {
    caption =
      courseKey === actKey
        ? `Your course and ${activityName} sit in the same place on the map: ${STATE[courseKey].describe}.`
        : `Same person, different challenge. Your course is ${STATE[courseKey].describe}; ${activityName} is ${STATE[actKey].describe}.`;
  }

  // One "We feel" line. A course that is too easy or too hard comes first: it is the most useful thing to act on.
  let weFeel: string | null = null;
  if (courseKey === "boredom") weFeel = "Your course isn't stretching you. That's a challenge gap, not a talent gap.";
  else if (courseKey === "anxiety") weFeel = "You're out of your depth in your course right now. That's a skill to build, not a verdict on you.";
  else if (zone && pathDims && !pathDims.includes(zone.dim)) {
    weFeel = `Your flow lives in ${ZONE[zone.dim].phrase}, but your chosen path runs on ${DIM_LABELS[pathDims[0]].toLowerCase()}. Worth checking before you commit.`;
  }

  // One step for Your Next Steps: the activity when it is in flow or close, else the course.
  let nextStep: string | null = null;
  if (noFlow) nextStep = NO_FLOW_STEP;
  else if (actKey === "flow") nextStep = `Protect your time for ${activityName}. Build your week around it.`;
  else if (actKey === "arousal") nextStep = `You're climbing at ${activityName}. Find one person a step ahead to practise with.`;
  else if (courseKey) nextStep = `Your course: ${STATE[courseKey].action.charAt(0).toLowerCase()}${STATE[courseKey].action.slice(1)}`;

  const coping = answers.FL5 !== undefined ? FL5_COPING[answers.FL5] : undefined;

  return {
    noFlow,
    zone,
    trigger,
    course,
    activity,
    activityName,
    caption,
    growthTip: coping ? COPING_TIP[coping] : null,
    weFeel,
    nextStep,
    coach,
  };
}
