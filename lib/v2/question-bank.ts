import type { BItem, Degree, DomainId, OptionKey, RoleId, ScreenId } from "./types";
import type { Discipline } from "../course-catalog";

export interface ScreenDef {
  id: ScreenId;
  category: string;
  prompt: string;
  hint?: string;
  multi?: boolean;
  options: { key: OptionKey; label: string }[];
}

/** "f" is defensively unreachable at runtime — Q0 only ever renders options a-e — but the
 * public contract is the full OptionKey domain so downstream indexing (`DEGREE_BY_Q0[key]`
 * with `key: OptionKey`) type-checks under strict mode. */
export const DEGREE_BY_Q0: Record<OptionKey, Degree> = {
  a: "engineering", b: "commerce", c: "science", d: "arts", e: "other", f: "other", g: "other",
};

/** Registration already asks the field of study, so Q0 never renders: the flow seeds
 * answers.Q0 from the profile's discipline via this map. Q0 stays in the bank as a
 * fallback for profiles with no discipline. */
export const Q0_KEY_BY_DISCIPLINE: Record<Discipline, OptionKey> = {
  tech_cs: "a", tech_engg: "a",
  business: "b", commerce: "b", economics: "b",
  science: "c",
  psychology: "d", humanities: "d", media: "d", design_arch: "d",
  law: "e", education: "e", hospitality: "e", schooling: "e",
};

export const B_SCENARIOS: Record<BItem, string> = {
  B1: "Sales went up 22% but profit fell 8%, and nobody can say why.",
  B2: "The deadline is Friday, and two of your teammates have stopped replying. The project is stuck.",
  B3: "You made something you're proud of (a reel, a design, a presentation) and almost nobody saw it.",
  B4: "You are given Rs 20,000 and 30 days to find out if a business idea works.",
  B5: "In your club or fest team, the same mistake happens every month and everyone just works around it.",
  B6: "A teammate who is usually reliable is quietly falling behind, and hasn't said why.",
};

export const B_REACTION_PROMPT = "What's your honest first reaction?";

/**
 * Every B question measures the same thing: how strongly the scenario pulls the student in.
 * The four answers always mean, in this order (and are scored by key in scoring/radar.ts):
 *   a  I want to get into this myself
 *   b  I'm curious, but I'd leave the doing to someone else
 *   c  it doesn't pull me either way
 *   d  it would drain me
 * Each scenario words them in its own terms, so six questions in a row do not read as one
 * question asked six times. When editing, keep each line true to its meaning above.
 */
export const B_REACTIONS: Record<BItem, [string, string, string, string]> = {
  B1: [
    "Give me the numbers. I want to find where the money went",
    "I'd want to hear the answer, but someone else can do the digging",
    "Numbers like these don't grab me",
    "Hunting through spreadsheets for it would wear me out",
  ],
  B2: [
    "I'd start reaching out to people and get the project moving again",
    "I'd want to know what happened, but I'd rather not be the one chasing",
    "I'd finish my own part and leave it at that",
    "Chasing people who have gone quiet would wear me out",
  ],
  B3: [
    "I'd already be working out how to get more people to see it",
    "I'd wonder why it didn't land, but I wouldn't be the one to fix it",
    "I'd shrug and move on to the next thing",
    "Trying to win attention for my work would wear me out",
  ],
  B4: [
    "I'm already planning how to spend the first Rs 5,000",
    "I'd love to watch someone try it, but I wouldn't run it",
    "It doesn't excite me, and it doesn't scare me",
    "That much uncertainty would wear me out",
  ],
  B5: [
    "I'd want to track down the cause and fix it for good",
    "I'd like to know why it keeps happening, but fixing it isn't for me",
    "If the workaround holds, I wouldn't think about it again",
    "Digging into how things are done and fixing them sounds tiring",
  ],
  B6: [
    "I'd find a quiet moment and ask them what's going on",
    "I'd wonder what's wrong, but leave it to someone closer to them",
    "I'd carry on with my own work and not dwell on it",
    "Getting into someone else's problems would wear me out",
  ],
};

const B_KEYS: OptionKey[] = ["a", "b", "c", "d"];

export const bOptions = (id: BItem): { key: OptionKey; label: string }[] =>
  B_REACTIONS[id].map((label, i) => ({ key: B_KEYS[i], label }));

const bScreen = (id: BItem): ScreenDef => ({
  id,
  category: "React honestly",
  prompt: B_SCENARIOS[id],
  hint: B_REACTION_PROMPT,
  options: bOptions(id),
});

export const C1_PROMPT = "From your answers so far, which of these worlds would you like to look inside?";

/** One-line descriptors appended to the C1 domain cards so the choice means
 * something to a student who hasn't met these worlds yet. */
export const C1_BLURBS: Record<DomainId, string> = {
  finance: "markets, money and what things are worth",
  business: "how companies run, grow and compete",
  entrepreneurship: "starting something of your own from scratch",
  technology: "building software and systems, and making sense of data",
  people_society: "understanding, teaching and helping people and communities",
};

// Part 4, "Your flow". FL2 and FL4 read differently for a student with no recent flow (FL1 = g).
export const FL2_PROMPT = "When time disappears, which of these is most true?";
export const FL2_PROMPT_NO_FLOW = "Picture time disappearing. Which of these would be most true?";
export const FL4_PROMPT = "Now think about that activity over the last few months, not just its best moment. Which line fits it best?";
export const FL4_PROMPT_NO_FLOW = "Now think about the subject you enjoy most or find easiest. Which line fits it best?";
const FL_STATE_OPTIONS: { key: OptionKey; label: string }[] = [
  { key: "a", label: "It stretches me and I'm keeping up" },
  { key: "b", label: "It's exciting but a bit much. I'm learning fast, not there yet" },
  { key: "c", label: "I'm out of my depth, and it's starting to worry me" },
  { key: "d", label: "I'm comfortable. I can handle it without much effort" },
  { key: "e", label: "It's easy enough that I'm bored" },
  { key: "f", label: "I've switched off. It doesn't feel like it matters" },
];

export const STATIC_SCREENS: Record<
  Exclude<ScreenId, "C1" | "C2" | "C3" | "C4" | "C5" | "D1" | "D2" | "F4">,
  ScreenDef
> = {
  Q0: {
    id: "Q0", category: "About you",
    prompt: "What are you studying right now?",
    options: [
      { key: "a", label: "Engineering / Technology" },
      { key: "b", label: "Commerce / Business" },
      { key: "c", label: "Science" },
      { key: "d", label: "Arts / Humanities / Design" },
      { key: "e", label: "Other" },
    ],
  },
  FL1: {
    id: "FL1", category: "Your flow",
    prompt: "Think of the last time you lost track of time, and it wasn't just scrolling. What were you doing?",
    hint: "A small moment counts. 'Nothing comes to mind' is a fair answer too.",
    options: [
      { key: "a", label: "Cracking a problem or a set of numbers until it clicked" },
      { key: "b", label: "Making something: a design, a video, a story, music or a craft" },
      { key: "c", label: "Getting a group to pull something off together" },
      { key: "d", label: "Helping someone, or a long conversation that really mattered" },
      { key: "e", label: "Building, fixing, cooking or setting up something hands-on" },
      { key: "f", label: "Running something of my own: a stall, a page, a side hustle" },
      { key: "g", label: "Nothing comes to mind lately" },
    ],
  },
  FL2: {
    id: "FL2", category: "Your flow",
    prompt: FL2_PROMPT,
    options: [
      { key: "a", label: "I know what \"done\" looks like" },
      { key: "b", label: "I can see straight away whether it's working" },
      { key: "c", label: "It's hard, but just within my reach" },
      { key: "d", label: "Nobody tells me how to do it" },
    ],
  },
  FL3: {
    id: "FL3", category: "Your flow",
    prompt: "Think about your course this semester. Which line sounds most like you?",
    options: FL_STATE_OPTIONS,
  },
  FL4: {
    id: "FL4", category: "Your flow",
    prompt: FL4_PROMPT,
    options: FL_STATE_OPTIONS,
  },
  FL5: {
    id: "FL5", category: "Your flow",
    prompt: "A subject or task gets too hard and you're falling behind. What do you usually do?",
    options: [
      { key: "a", label: "Break it into smaller pieces and keep going" },
      { key: "b", label: "Find a person or a video to show me how" },
      { key: "c", label: "Push through the stress until it's over" },
      { key: "d", label: "Set it aside and go back to what I'm good at" },
    ],
  },
  A1: {
    id: "A1", category: "How you work",
    prompt: "After a packed day, your friends are planning a big get-together this evening. What do you do?",
    options: [
      { key: "a", label: "I'm in. That's how I recharge" },
      { key: "b", label: "Go for a bit, leave early" },
      { key: "c", label: "Skip it. I recharge alone" },
      { key: "d", label: "Only if I'm the one organising it" },
    ],
  },
  A2: {
    id: "A2", category: "How you work",
    prompt: "Where did your best work this year actually happen?",
    options: [
      { key: "a", label: "Alone, headphones on" },
      { key: "b", label: "With one or two people" },
      { key: "c", label: "In a full team" },
      { key: "d", label: "While teaching or helping someone" },
    ],
  },
  A3: {
    id: "A3", category: "How you work",
    prompt: "A choice is due tomorrow and you still haven't picked one. What do you do?",
    options: [
      { key: "a", label: "Make a quick list and compare them" },
      { key: "b", label: "Go with my gut" },
      { key: "c", label: "Ask seniors or friends what they'd pick" },
      { key: "d", label: "Pick the one that keeps the most options open" },
    ],
  },
  A4: {
    id: "A4", category: "How you work",
    prompt: "A great opportunity comes up, but half the details are missing. What do you do?",
    options: [
      { key: "a", label: "Wait for clarity before committing" },
      { key: "b", label: "Say yes and figure it out" },
      { key: "c", label: "Say yes if someone I trust is in" },
      { key: "d", label: "Research fast, then decide" },
    ],
  },
  A5: {
    id: "A5", category: "How you work",
    prompt: "Two teams want you on board. Team A gives clear tasks and regular check-ins. Team B says: here's the goal, do it your way. Which would you take?",
    options: [
      { key: "a", label: "Team A, with clear tasks" },
      { key: "b", label: "Team B, doing it my way" },
      { key: "c", label: "Team B, if I had a mentor to turn to" },
      { key: "d", label: "Whichever team has people I click with" },
    ],
  },
  A6: {
    id: "A6", category: "How you work",
    prompt: "A project has no deadline. What usually happens?",
    options: [
      { key: "a", label: "I give myself deadlines early on" },
      { key: "b", label: "I make a plan, then work at a steady pace" },
      { key: "c", label: "I start once a date appears" },
      { key: "d", label: "I only really get going when the pressure builds" },
    ],
  },
  A7: {
    id: "A7", category: "How you work",
    prompt: "If the right opportunity meant moving away from where you live now, what would you want to do?",
    options: [
      { key: "a", label: "Move anywhere in the world for it" },
      { key: "b", label: "Move anywhere in India for it" },
      { key: "c", label: "Move only if the offer is exceptional" },
      { key: "d", label: "I'd rather find something near where I live" },
    ],
  },
  B1: bScreen("B1"), B2: bScreen("B2"), B3: bScreen("B3"),
  B4: bScreen("B4"), B5: bScreen("B5"), B6: bScreen("B6"),
  E1: {
    id: "E1", category: "Roots",
    prompt: "If you could fully protect only one of these in your career, which would it be?",
    hint: "The others may sometimes take a hit. Pick what you'd truly protect.",
    options: [
      { key: "a", label: "Meaning: work that matters to me" },
      { key: "b", label: "Mastery: getting very good at something" },
      { key: "c", label: "Freedom: control over my time and choices" },
      { key: "d", label: "Relationships: time for the people I care about" },
      { key: "e", label: "Health: energy and peace of mind" },
      { key: "f", label: "Money: a good income and security" },
    ],
  },
  E2: {
    id: "E2", category: "Roots",
    prompt: "Losing which of these would make even a dream job not worth it?",
    options: [
      { key: "a", label: "Meaning: work that actually matters to me" },
      { key: "b", label: "Mastery: getting genuinely good at something" },
      { key: "c", label: "Freedom: control over my time and choices" },
      { key: "d", label: "Relationships: time for the people I care about" },
      { key: "e", label: "Health: energy and peace of mind" },
      { key: "f", label: "Money: comfort and security" },
    ],
  },
  E3: {
    id: "E3", category: "Roots",
    prompt: "How are career decisions usually made in your family?",
    hint: "Every family does this differently. There is no right answer.",
    options: [
      { key: "a", label: "I decide, and let them know" },
      { key: "b", label: "We decide together" },
      { key: "c", label: "Their approval matters a lot to my decision" },
      { key: "d", label: "I'd sometimes choose differently if it were only up to me" },
    ],
  },
  F1: {
    id: "F1", category: "Reality & path",
    prompt: "How much hands-on experience have you had in the field you're leaning towards?",
    hint: "Or the field you're most curious about. Projects, family work, volunteering and online courses all count.",
    options: [
      { key: "a", label: "None yet" },
      { key: "b", label: "One project or internship" },
      { key: "c", label: "A few projects or internships" },
      { key: "d", label: "Ongoing: it's already part of my life" },
    ],
  },
  F2: {
    id: "F2", category: "Reality & path",
    prompt: "Have you ever spoken to someone who actually does this job for a living?",
    options: [
      { key: "a", label: "No, not yet" },
      { key: "b", label: "Once" },
      { key: "c", label: "A few times" },
      { key: "d", label: "Yes, regularly" },
    ],
  },
  F3: {
    id: "F3", category: "Reality & path",
    prompt: "What's your plan after graduation?",
    hint: "Start working: a job, a business, family work or a government exam. Higher studies: another degree, including CAT or GATE preparation.",
    options: [
      { key: "a", label: "Higher studies" },
      { key: "b", label: "Start working" },
      { key: "c", label: "Still undecided" },
    ],
  },
  F5a: {
    id: "F5a", category: "Reality & path", multi: true,
    prompt: "Which countries are you considering?",
    hint: "Pick all that apply.",
    options: [
      { key: "a", label: "USA" },
      { key: "b", label: "UK" },
      { key: "c", label: "Canada" },
      { key: "d", label: "Australia" },
      { key: "e", label: "Germany" },
      { key: "f", label: "Another country, or not decided yet" },
    ],
  },
  F5b: {
    id: "F5b", category: "Reality & path",
    prompt: "When would you want to start studying abroad?",
    options: [
      { key: "a", label: "Within 12 months" }, { key: "b", label: "1 to 2 years" },
      { key: "c", label: "2 to 3 years" }, { key: "d", label: "No fixed timeline" },
    ],
  },
  F5c: {
    id: "F5c", category: "Reality & path",
    prompt: "How do you expect to pay for it?",
    hint: "Plans change, and many students start without one.",
    options: [
      { key: "a", label: "My family would pay" },
      { key: "b", label: "An education loan, with family help" },
      { key: "c", label: "Only if I get a scholarship" },
      { key: "d", label: "I haven't planned this yet" },
    ],
  },
};

/** One neutral prompt for every A7 answer: echoing A7 back would push students to stay consistent with it. */
export function F4_PROMPT(_a7: OptionKey): string {
  return "Would you consider studying abroad?";
}

export const F4_OPTIONS: { key: OptionKey; label: string }[] = [
  { key: "a", label: "Definitely" },
  { key: "b", label: "Open to it" },
  { key: "c", label: "I'd rather study in India" },
];

interface CScreenDef {
  id: "C2" | "C3" | "C4" | "C5";
  prompt: string;
  options: { key: OptionKey; label: string; weights: Partial<Record<RoleId, number>> }[];
}

export const C_BRANCHES: Record<DomainId, { roles: RoleId[]; screens: CScreenDef[] }> = {
  finance: {
    roles: ["markets", "deals", "risk", "advisory"],
    screens: [
      { id: "C2", prompt: "Monday morning at a finance firm. Which of these would you rather be doing?", options: [
        { key: "a", label: "Tracing a figure back through the accounts until it adds up", weights: { markets: 3, risk: 2 } },
        { key: "b", label: "Running the negotiation that decides the price", weights: { deals: 3, advisory: 1 } },
        { key: "c", label: "Doing the review that catches the mistake everyone missed", weights: { risk: 3, markets: 1 } },
        { key: "d", label: "Helping someone decide what to do with their money", weights: { advisory: 3, deals: 1 } },
      ]},
      { id: "C3", prompt: "Which failure would sting the most?", options: [
        { key: "a", label: "You called it right, but put the wrong amount of money on it", weights: { markets: 3 } },
        { key: "b", label: "The deal closed, but the other side won", weights: { deals: 3 } },
        { key: "c", label: "The report you signed off had a hole in it", weights: { risk: 3 } },
        { key: "d", label: "A client followed your advice and it didn't work out", weights: { advisory: 3 } },
      ]},
      { id: "C4", prompt: "If you could always be right about one thing, which would you pick?", options: [
        { key: "a", label: "Where the price is going", weights: { markets: 3 } },
        { key: "b", label: "What a business is really worth", weights: { deals: 3 } },
        { key: "c", label: "What could break, and how badly", weights: { risk: 3 } },
        { key: "d", label: "What this person should do next with their money", weights: { advisory: 3 } },
      ]},
      { id: "C5", prompt: "Which comment about your work would sting the most?", options: [
        { key: "a", label: "“Safe, but never called it early”", weights: { markets: 3 } },
        { key: "b", label: "“Good analyst, but couldn't close”", weights: { deals: 3 } },
        { key: "c", label: "“Fast, but missed things”", weights: { risk: 3 } },
        { key: "d", label: "“Smart, but nobody trusted them”", weights: { advisory: 3 } },
      ]},
    ],
  },
  business: {
    roles: ["operations", "strategy", "growth", "people_hr"],
    screens: [
      { id: "C2", prompt: "Monday morning at a company. Which of these would you rather be doing?", options: [
        { key: "a", label: "Mapping where an order gets stuck on its way to the customer", weights: { operations: 3 } },
        { key: "b", label: "Deciding where the company should expand next", weights: { strategy: 3 } },
        { key: "c", label: "Figuring out why people click but don't buy", weights: { growth: 3 } },
        { key: "d", label: "Understanding why good people keep leaving", weights: { people_hr: 3 } },
      ]},
      { id: "C3", prompt: "Which failure would sting the most?", options: [
        { key: "a", label: "You made it work, but it fell apart as it grew", weights: { operations: 3 } },
        { key: "b", label: "You made the right call, but two years too late", weights: { strategy: 3 } },
        { key: "c", label: "You built a good product, but nobody ever heard of it", weights: { growth: 3 } },
        { key: "d", label: "You hit the numbers, but lost the team", weights: { people_hr: 3 } },
      ]},
      { id: "C4", prompt: "If you could always be right about one thing, which would you pick?", options: [
        { key: "a", label: "How the work actually gets done", weights: { operations: 3, strategy: 1 } },
        { key: "b", label: "Where the industry is going", weights: { strategy: 3 } },
        { key: "c", label: "What makes someone choose us", weights: { growth: 3, strategy: 1 } },
        { key: "d", label: "Who to hire, and who to let go", weights: { people_hr: 3 } },
      ]},
      { id: "C5", prompt: "Which comment about your work would sting the most?", options: [
        { key: "a", label: "“Great ideas, but nothing shipped”", weights: { operations: 3 } },
        { key: "b", label: "“Efficient, but no bigger picture”", weights: { strategy: 3 } },
        { key: "c", label: "“Solid work, but nothing ever landed”", weights: { growth: 3 } },
        { key: "d", label: "“Delivered the numbers, but burned out the people”", weights: { people_hr: 3 } },
      ]},
    ],
  },
  entrepreneurship: {
    roles: ["founder", "product", "sales", "operator"],
    screens: [
      { id: "C2", prompt: "Every idea comes with one big problem. Which would you rather deal with?", options: [
        { key: "a", label: "Nobody knows yet if people want it", weights: { founder: 3 } },
        { key: "b", label: "People want it, but it's confusing to use", weights: { product: 3 } },
        { key: "c", label: "It's good, but too few people ever find it", weights: { sales: 3 } },
        { key: "d", label: "It works, but it breaks when it grows", weights: { operator: 3 } },
      ]},
      { id: "C3", prompt: "Which of these mornings would you enjoy most?", options: [
        { key: "a", label: "Talking to ten potential customers to test the idea", weights: { founder: 3, sales: 1 } },
        { key: "b", label: "Watching five people use it and noting where they hesitate", weights: { product: 3 } },
        { key: "c", label: "Pitching again after six nos", weights: { sales: 3 } },
        { key: "d", label: "Fixing last week's breakdown so it never happens again", weights: { operator: 3 } },
      ]},
      { id: "C4", prompt: "If you could only have one of these strengths, which would you pick?", options: [
        { key: "a", label: "The nerve to start before it's ready", weights: { founder: 3 } },
        { key: "b", label: "The instinct for what to build next", weights: { product: 3, founder: 1 } },
        { key: "c", label: "The knack for getting almost anyone to say yes", weights: { sales: 3 } },
        { key: "d", label: "The ability to make anything run without you", weights: { operator: 3 } },
      ]},
      { id: "C5", prompt: "Which comment about your work would sting the most?", options: [
        { key: "a", label: "“Waited until it was safe”", weights: { founder: 3 } },
        { key: "b", label: "“Built what they liked, not what was needed”", weights: { product: 3 } },
        { key: "c", label: "“Great product, but no customers”", weights: { sales: 3 } },
        { key: "d", label: "“Grew fast, then fell over”", weights: { operator: 3 } },
      ]},
    ],
  },
  technology: {
    roles: ["build", "data", "product_tech", "infrastructure"],
    screens: [
      { id: "C2", prompt: "Monday morning on a tech team. Which of these would you rather be doing?", options: [
        { key: "a", label: "Building something from scratch for a Friday deadline", weights: { build: 3 } },
        { key: "b", label: "Finding out why a report shows a different total every morning", weights: { data: 3 } },
        { key: "c", label: "Settling the argument over what to build at all", weights: { product_tech: 3 } },
        { key: "d", label: "Getting the site back up after it went down at 3am", weights: { infrastructure: 3 } },
      ]},
      { id: "C3", prompt: "Which failure would sting the most?", options: [
        { key: "a", label: "The software works, but the code is a mess nobody can touch", weights: { build: 3 } },
        { key: "b", label: "A clean analysis that reached the wrong conclusion", weights: { data: 3 } },
        { key: "c", label: "You built what was asked, but nobody used it", weights: { product_tech: 3 } },
        { key: "d", label: "The system ran perfectly until the one day it didn't", weights: { infrastructure: 3 } },
      ]},
      { id: "C4", prompt: "If you could always be right about one thing, which would you pick?", options: [
        { key: "a", label: "How to build it so it works", weights: { build: 3 } },
        { key: "b", label: "What the data actually says", weights: { data: 3 } },
        { key: "c", label: "What's worth building", weights: { product_tech: 3, data: 1 } },
        { key: "d", label: "Where it breaks under heavy use", weights: { infrastructure: 3, build: 1 } },
      ]},
      { id: "C5", prompt: "Which comment about your work would sting the most?", options: [
        { key: "a", label: "“Clever code, but it took three times as long”", weights: { build: 3 } },
        { key: "b", label: "“Impressive chart, but wrong question”", weights: { data: 3 } },
        { key: "c", label: "“Shipped a lot, but none of it mattered”", weights: { product_tech: 3 } },
        { key: "d", label: "“Fast, but it went down twice”", weights: { infrastructure: 3 } },
      ]},
    ],
  },
  people_society: {
    roles: ["psychology", "education", "policy", "community"],
    screens: [
      { id: "C2", prompt: "Four situations need someone this morning. Which one do you step into?", options: [
        { key: "a", label: "One person, one hour, and something they've never said aloud", weights: { psychology: 3 } },
        { key: "b", label: "A class of thirty, all stuck on the same idea", weights: { education: 3 } },
        { key: "c", label: "A badly written rule that affects a lakh people", weights: { policy: 3 } },
        { key: "d", label: "A service that exists, and a community that isn't using it", weights: { community: 3 } },
      ]},
      { id: "C3", prompt: "Which failure would sting the most?", options: [
        { key: "a", label: "Someone trusted you, and you missed what was wrong", weights: { psychology: 3 } },
        { key: "b", label: "You explained it well, and they still couldn't do it", weights: { education: 3 } },
        { key: "c", label: "You backed the right policy, and it never got implemented", weights: { policy: 3 } },
        { key: "d", label: "The programme worked, and you couldn't keep it going", weights: { community: 3 } },
      ]},
      { id: "C4", prompt: "If you could always be right about one thing, which would you pick?", options: [
        { key: "a", label: "What's really going on with this person", weights: { psychology: 3 } },
        { key: "b", label: "How someone learns best", weights: { education: 3, psychology: 1 } },
        { key: "c", label: "What the system should change", weights: { policy: 3 } },
        { key: "d", label: "What this community actually needs", weights: { community: 3, policy: 1 } },
      ]},
      { id: "C5", prompt: "Which comment about your work would sting the most?", options: [
        { key: "a", label: "“Kind, but never went deep”", weights: { psychology: 3 } },
        { key: "b", label: "“Knew the subject, but couldn't teach it”", weights: { education: 3 } },
        { key: "c", label: "“Good intentions, but no evidence”", weights: { policy: 3 } },
        { key: "d", label: "“Great report, but nothing changed”", weights: { community: 3 } },
      ]},
    ],
  },
};

export const D_OPTIONS = {
  d1: [
    { key: "a" as const, label: "That wouldn't bother me" },
    { key: "b" as const, label: "I could live with it, once I see why" },
    { key: "c" as const, label: "Hard, but I'd get used to it" },
    { key: "d" as const, label: "I couldn't live with that" },
  ],
  d2: [
    { key: "a" as const, label: "Yes, gladly" },
    { key: "b" as const, label: "Yes, if it's clearly building toward something" },
    { key: "c" as const, label: "I'd try" },
    { key: "d" as const, label: "No" },
  ],
};

export const D_STATEMENTS: Record<RoleId, { cost: string; grind: string }> = {
  markets: {
    cost: "Being wrong in public, with a number attached, every month",
    grind: "Five years reading dry material to spot the one line that matters",
  },
  deals: {
    cost: "Weeks of waiting, then a late-night scramble",
    grind: "Five years building models seniors present",
  },
  risk: {
    cost: "Being the person who slows things down, and unpopular for it",
    grind: "Five years of rules that change yearly, right in ways nobody thanks you for",
  },
  advisory: {
    cost: "Sitting with someone's worry about money, without promising results",
    grind: "Five years of trust built one person at a time",
  },
  operations: {
    cost: "Fixing things so well that nobody notices they were broken",
    grind: "Five years of small improvements that only compound if you stay",
  },
  strategy: {
    cost: "Months of work that someone else decides to use or drop",
    grind: "Five years of being new to every industry",
  },
  growth: {
    cost: "Most experiments failing, and the numbers showing it",
    grind: "Five years of public failures judged on the last number",
  },
  people_hr: {
    cost: "Holding secrets you cannot repeat",
    grind: "Five years of results that show up as things that did not happen",
  },
  founder: {
    cost: "Long stretches of uncertain income, with no proof it's working",
    grind: "Five years of income and status dipping in front of batchmates",
  },
  product: {
    cost: "Being responsible for results, without the authority to make them happen",
    grind: "Five years of watching people misuse what you built",
  },
  sales: {
    cost: "Being told no every day, and having it counted",
    grind: "Five years starting every month at zero",
  },
  operator: {
    cost: "Cleaning up after decisions you did not make",
    grind: "Five years of being essential and invisible",
  },
  build: {
    cost: "Being a beginner again every eighteen months",
    grind: "Five years of bugs that turn out to be one character",
  },
  data: {
    cost: "Mostly cleaning up messy data, rarely finding the insight",
    grind: "Five years of saying “the data cannot tell us that”",
  },
  product_tech: {
    cost: "Saying no to people you like, repeatedly",
    grind: "Five years of shipped things getting killed",
  },
  infrastructure: {
    cost: "Being noticed only when something breaks",
    grind: "Five years of preventing problems nobody knows about",
  },
  psychology: {
    cost: "Carrying other people's distress that you cannot talk about",
    grind: "Five to seven years of training before independent practice",
  },
  education: {
    cost: "Giving the same explanation for the hundredth time, as if it were the first",
    grind: "Five years of rarely knowing if it made a difference",
  },
  policy: {
    cost: "Watching evidence lose to politics",
    grind: "Five years for one change to move, if it moves",
  },
  community: {
    cost: "Working with tight budgets and small teams on a very large problem",
    grind: "Five years of programmes ending when funding ends",
  },
};
