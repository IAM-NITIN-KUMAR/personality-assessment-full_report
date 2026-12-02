import { Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { ReactNode } from "react";
import { FLOW_FOOTER, FLOW_GRID, FLOW_GRID_CHALLENGE, FLOW_GRID_SKILL, FLOW_NO_FLOW_LINE } from "./flow-state";
import type { FlowReport, FlowStateCard } from "./flow-state";
import { DIM_LABELS } from "./types";
import { THEME } from "../theme";

// react-pdf counterpart of components/v2/flow-page.tsx. Base-14 fonts only, like report-pdf.tsx.
const INK = "#0A0E1A", INK_700 = "#1A1D26", INK_500 = "#3A3D48", INK_400 = "#6B6F78";
const LINE = THEME.line, ACCENT = THEME.accent, CHIP_BG = THEME.tint, CARD_BG = THEME.surfaceSubtle;
const SANS = "Helvetica", BOLD = "Helvetica-Bold", ITALIC = "Helvetica-Oblique", MONO_BOLD = "Courier-Bold";
const WARM_BG = "#fdf1e7", WARM_INK = "#9a4a0b", GREY_BG = "#eef0f4", FLOW_BG = "#dbe7fb";

const s = StyleSheet.create({
  page: { paddingTop: 34, paddingBottom: 34, paddingHorizontal: 34, fontSize: 9, color: INK_500, fontFamily: SANS },
  eyebrow: { fontFamily: MONO_BOLD, fontSize: 7.5, color: ACCENT, letterSpacing: 1.2, textTransform: "uppercase" },
  title: { fontFamily: BOLD, fontSize: 22, color: INK, marginTop: 3, lineHeight: 1.15 },
  lead: { fontSize: 9.5, color: INK_400, lineHeight: 1.5, marginTop: 6, marginBottom: 18, maxWidth: 450 },
  twoCol: { flexDirection: "row", gap: 10, marginBottom: 20 },
  card: { flex: 1, borderWidth: 1, borderColor: LINE, backgroundColor: CARD_BG, borderRadius: 10, padding: 14 },
  label: { fontFamily: MONO_BOLD, fontSize: 6.5, color: INK_400, textTransform: "uppercase", letterSpacing: 0.8 },
  big: { fontFamily: BOLD, fontSize: 18, color: ACCENT, marginTop: 6, lineHeight: 1.15 },
  body: { fontSize: 9.5, color: INK_500, lineHeight: 1.5, marginTop: 6 },
  check: { fontFamily: BOLD, fontSize: 8.5, color: ACCENT, marginTop: 8 },
  checkMixed: { fontFamily: BOLD, fontSize: 8.5, color: "#92400e", marginTop: 8 },
  dimChip: { fontFamily: MONO_BOLD, fontSize: 6.5, color: ACCENT, backgroundColor: CHIP_BG, borderRadius: 4, paddingHorizontal: 4, paddingVertical: 2 },
  head: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 9 },
  headDot: { width: 13, height: 13, borderRadius: 6.5, backgroundColor: CHIP_BG },
  headText: { fontFamily: BOLD, fontSize: 9.5, color: INK_700, textTransform: "uppercase", letterSpacing: 0.9 },
  mapBox: { flexDirection: "row", borderWidth: 1, borderColor: LINE, backgroundColor: CARD_BG, borderRadius: 12, padding: 14, gap: 16, marginBottom: 20 },
  mapLeft: { width: 285 },
  mapRow: { flexDirection: "row", alignItems: "stretch" },
  yAxis: { width: 34, justifyContent: "space-between", paddingVertical: 4, paddingRight: 4 },
  yText: { fontSize: 6.5, color: INK_400, textAlign: "right" },
  grid: { flex: 1, gap: 3 },
  gridRow: { flexDirection: "row", gap: 3 },
  cell: { flex: 1, height: 68, borderRadius: 6, padding: 4, justifyContent: "space-between" },
  cellText: { fontFamily: BOLD, fontSize: 8.5 },
  pill: { alignSelf: "flex-start", fontFamily: BOLD, fontSize: 6, color: "#ffffff", borderRadius: 7, paddingHorizontal: 4, paddingVertical: 1.5, marginTop: 1 },
  xAxis: { flexDirection: "row", gap: 3, marginTop: 3, marginLeft: 34 },
  xText: { flex: 1, fontSize: 6.5, color: INK_400, textAlign: "center" },
  axisCap: { fontFamily: MONO_BOLD, fontSize: 6, color: INK_400, letterSpacing: 0.8, textTransform: "uppercase" },
  legend: { flex: 1, gap: 14, paddingTop: 8 },
  legendRow: { flexDirection: "row", gap: 6 },
  legendNum: { width: 13, height: 13, borderRadius: 6.5, color: "#ffffff", fontFamily: MONO_BOLD, fontSize: 7, textAlign: "center", paddingTop: 2.5 },
  legendState: { fontFamily: BOLD, fontSize: 12, textTransform: "capitalize", marginTop: 1 },
  legendQuote: { fontFamily: ITALIC, fontSize: 9, color: INK_500, lineHeight: 1.4, marginTop: 2 },
  caption: { fontFamily: BOLD, fontSize: 9.5, color: INK_700, lineHeight: 1.45, borderTopWidth: 1, borderTopColor: LINE, paddingTop: 7 },
  stretch: { flex: 1, borderWidth: 1, borderColor: LINE, backgroundColor: CARD_BG, borderRadius: 10, padding: 14 },
  stretchTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  tag: { fontFamily: MONO_BOLD, fontSize: 6.5, borderRadius: 4, paddingHorizontal: 4, paddingVertical: 2 },
  stretchTitle: { fontFamily: BOLD, fontSize: 14, color: INK_700, marginTop: 9 },
  foot: { marginTop: 8, fontSize: 9, color: INK_700, lineHeight: 1.45 },
  coach: { borderWidth: 1, borderColor: "#fde4b0", backgroundColor: "#fffaf0", borderRadius: 9, padding: 11, marginBottom: 14 },
  coachHead: { fontFamily: MONO_BOLD, fontSize: 6.5, color: "#92400e", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 3 },
  coachText: { fontSize: 8.5, color: INK_500, lineHeight: 1.45, marginTop: 3 },
  footer: { marginTop: "auto", borderTopWidth: 1, borderTopColor: LINE, paddingTop: 7, fontSize: 7.5, color: INK_400 },
});

function Head({ children }: { children: string }) {
  return (
    <View style={s.head}>
      <View style={s.headDot} />
      <Text style={s.headText}>{children}</Text>
    </View>
  );
}

function cellColours(key: string, state: string | null): { bg: string; ink: string; border?: string } {
  if (key === "flow") return { bg: FLOW_BG, ink: ACCENT };
  if (key === "anxiety" || key === "worry") return { bg: WARM_BG, ink: WARM_INK };
  if (state === "apathy" || state === "boredom" || key === "relaxation") return { bg: GREY_BG, ink: INK_400 };
  return { bg: "#ffffff", ink: INK_500, border: LINE };
}

function FlowMap({ f }: { f: FlowReport }) {
  // Each coach line below takes room from the map, so the page stays on one sheet.
  const cellHeight = Math.max(46, 68 - 9 * f.coach.length);
  return (
    <View style={s.mapLeft}>
      <Text style={s.axisCap}>How big the challenge</Text>
      <View style={[s.mapRow, { marginTop: 3 }]}>
        <View style={s.yAxis}>
          {FLOW_GRID_CHALLENGE.map((l) => (
            <Text key={l} style={s.yText}>{l}</Text>
          ))}
        </View>
        <View style={s.grid}>
          {FLOW_GRID.map((row, r) => (
            <View key={r} style={s.gridRow}>
              {row.map((cell) => {
                const c = cellColours(cell.key, cell.state);
                const course = cell.state !== null && f.course?.state === cell.state;
                const activity = cell.state !== null && f.activity?.state === cell.state;
                const borderColor = activity ? ACCENT : course ? INK_500 : c.border;
                return (
                  <View
                    key={cell.key}
                    style={[s.cell, { backgroundColor: c.bg, height: cellHeight }, borderColor ? { borderWidth: activity || course ? 1.5 : 1, borderColor } : {}]}
                  >
                    <Text style={[s.cellText, { color: c.ink }]}>{cell.label}</Text>
                    <View>
                      {course && <Text style={[s.pill, { backgroundColor: INK_500 }]}>1 Your course</Text>}
                      {activity && <Text style={[s.pill, { backgroundColor: ACCENT }]}>2 {f.zone ? f.zone.title : "Best subject"}</Text>}
                    </View>
                  </View>
                );
              })}
            </View>
          ))}
        </View>
      </View>
      <View style={s.xAxis}>
        {FLOW_GRID_SKILL.map((l) => (
          <Text key={l} style={s.xText}>{l}</Text>
        ))}
      </View>
      <Text style={[s.axisCap, { textAlign: "right", marginTop: 2 }]}>Your skill</Text>
    </View>
  );
}

function Legend({ n, label, c, tone }: { n: number; label: string; c: FlowStateCard; tone: string }) {
  return (
    <View style={s.legendRow}>
      <Text style={[s.legendNum, { backgroundColor: tone }]}>{n}</Text>
      <View style={{ flex: 1 }}>
        <Text style={s.label}>{label}</Text>
        <Text style={[s.legendState, { color: tone === ACCENT ? ACCENT : INK_700 }]}>{c.state}</Text>
        <Text style={s.legendQuote}>&ldquo;{c.quote}&rdquo;</Text>
      </View>
    </View>
  );
}

function Stretch({ n, c, tone }: { n: number; c: FlowStateCard; tone: string }) {
  const warm = c.state === "boredom" || c.state === "anxiety" || c.state === "apathy";
  return (
    <View style={s.stretch} wrap={false}>
      <View style={s.stretchTop}>
        <Text style={[s.legendNum, { backgroundColor: tone }]}>{n}</Text>
        <Text style={[s.tag, warm ? { color: WARM_INK, backgroundColor: "#fff3e6" } : { color: ACCENT, backgroundColor: CHIP_BG }]}>{c.tag}</Text>
      </View>
      <Text style={s.stretchTitle}>{c.title}</Text>
      <Text style={s.body}>{c.action}</Text>
      <Text style={s.foot}>
        <Text style={{ fontFamily: BOLD }}>{c.footLabel}: </Text>
        {c.foot}
      </Text>
    </View>
  );
}

export function FlowPdfPage({ f, tag }: { f: FlowReport; tag: ReactNode }) {
  return (
    <Page size="A4" style={s.page}>
      {tag}
      <Text style={s.eyebrow}>Your flow</Text>
      <Text style={s.title}>Where time disappears for you</Text>
      <Text style={s.lead}>
        Flow is when the challenge in front of you matches your skill, and time disappears. Here is where that happens for you, and whether your course is stretching you.
      </Text>

      <View style={s.twoCol} wrap={false}>
        <View style={s.card}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text style={s.label}>Where you lose track of time</Text>
            {f.zone && <Text style={s.dimChip}>{DIM_LABELS[f.zone.dim].toUpperCase()}</Text>}
          </View>
          {f.zone ? (
            <>
              <Text style={s.big}>{f.zone.title}</Text>
              <Text style={s.body}>{f.zone.line}</Text>
              {f.zone.check !== "none" && (
                <Text style={f.zone.check === "confirmed" ? s.check : s.checkMixed}>
                  {f.zone.check === "confirmed" ? "Confirmed by your reactions" : "Mixed signal: we'll look at it together"}
                </Text>
              )}
            </>
          ) : (
            <>
              <Text style={[s.big, { color: INK_700 }]}>Not found yet</Text>
              <Text style={s.body}>{FLOW_NO_FLOW_LINE}</Text>
            </>
          )}
        </View>
        {f.trigger && (
          <View style={s.card}>
            <Text style={s.label}>What gets you there</Text>
            <Text style={s.big}>{f.trigger.title}</Text>
            <Text style={s.body}>
              {f.trigger.line}
              {f.trigger.note ? ` ${f.trigger.note}` : ""}
            </Text>
          </View>
        )}
      </View>

      {f.course && f.activity && (
        <View wrap={false}>
          <Head>Your flow map</Head>
          <View style={s.mapBox}>
            <FlowMap f={f} />
            <View style={s.legend}>
              <Legend n={1} label="Your course" c={f.course} tone={INK_500} />
              <Legend n={2} label={f.zone ? "Your flow activity" : "Your best subject"} c={f.activity} tone={ACCENT} />
              {f.caption && <Text style={s.caption}>{f.caption}</Text>}
            </View>
          </View>
        </View>
      )}

      {(f.course || f.activity) && (
        <View wrap={false} style={{ marginBottom: 18 }}>
          <Head>Your next stretch</Head>
          <View style={{ flexDirection: "row", gap: 9 }}>
            {f.course && <Stretch n={1} c={f.course} tone={INK_500} />}
            {f.activity && <Stretch n={2} c={f.activity} tone={ACCENT} />}
          </View>
        </View>
      )}

      {f.coach.length > 0 && (
        <View style={s.coach} wrap={false}>
          <Text style={s.coachHead}>For your coach</Text>
          {f.coach.map((c) => (
            <Text key={c} style={s.coachText}>{c}</Text>
          ))}
        </View>
      )}

      <Text style={s.footer}>{FLOW_FOOTER}</Text>
    </Page>
  );
}
