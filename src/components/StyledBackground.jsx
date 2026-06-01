/**
 * StyledBackground Component
 * --------------------------
 * A theme-based animated background system used for spiritual / knowledge-driven UI layers.
 *
 * It provides multiple predefined visual themes (gradient + glow + UI color tokens)
 * that can be switched dynamically using the `theme` prop.
 *
 * --------------------------
 * ⚠️ IMPORTANT (TypeScript / VSCode behavior note)
 * --------------------------
 * By default, the `theme` prop is typed as a plain `string`.
 * This causes VSCode / TypeScript to:
 *  - Infer `theme` as a generic string (not restricted keys of THEMES)
 *  - Lose autocomplete for valid theme names
 *  - Allow invalid theme strings without errors
 *  - Potentially weaken `t = THEMES[theme]` type safety (becomes `any`-like)
 *
 * Recommended improvement (optional but strongly suggested):
 * ```ts
 * type ThemeKey = keyof typeof THEMES;
 *
 * export default function StyledBackground({
 *   theme = "scholarlyTwilight",
 * }: {
 *   theme?: ThemeKey;
 * }) {
 * ```
 *
 * This ensures:
 *  - Only valid theme keys can be passed
 *  - Full IntelliSense support in VSCode
 *  - Safer indexing: THEMES[theme] is always valid
 *
 * --------------------------
 * THEMES structure
 * --------------------------
 * Each theme defines a full design token set:
 *
 * - bg: background gradient
 * - blobA / blobB: ambient glow layers
 * - titleAccent: heading accent color
 * - subtitle: secondary text color
 * - text: primary text color
 * - paragraph: body text color
 * - primaryBtn / secondaryBtn / neutralBtn: button styles
 * - fillPrimary / fillSecondary / fillNeutral: UI surface fills
 *
 * --------------------------
 * Default behavior
 * --------------------------
 * If an invalid theme is provided, it safely falls back to:
 * `scholarlyTwilight`
 */

import { motion } from "framer-motion";

/**
 * Theme configuration object
 * Freezes keys so VSCode can infer literal types correctly
 */
const THEMES = {
  nightGuidance: {
    bg: "bg-gradient-to-br from-slate-950 via-slate-900 to-black",
    blobA: "bg-orange-500/20",
    blobB: "bg-amber-500/15",
    titleAccent: "text-orange-400",
    subtitle: "text-slate-300",
    text: "text-white",
    paragraph: "text-slate-300",
    primaryBtn:
      "bg-gradient-to-r from-orange-500 to-amber-500 text-black shadow-orange-500/30",
    secondaryBtn: "bg-orange-500/10 border-orange-400/30 text-orange-300",
    neutralBtn: "bg-white/5 border-slate-700 text-slate-200",
    fillPrimary: "bg-black/10",
    fillSecondary: "bg-orange-500/20",
    fillNeutral: "bg-white/10"
  },

  knowledgeDeepBlue: {
    bg: "bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950",
    blobA: "bg-blue-500/20",
    blobB: "bg-indigo-500/15",
    titleAccent: "text-blue-400",
    subtitle: "text-slate-300",
    text: "text-white",
    paragraph: "text-slate-300",
    primaryBtn:
      "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-blue-500/30",
    secondaryBtn: "bg-blue-500/10 border-blue-400/30 text-blue-300",
    neutralBtn: "bg-white/5 border-slate-700 text-slate-200",
    fillPrimary: "bg-white/10",
    fillSecondary: "bg-blue-500/20",
    fillNeutral: "bg-white/10"
  },
  cleanDaylight: {
    bg: "bg-gradient-to-br from-amber-50 via-white to-slate-100",

    // 🌤️ soft ambient depth instead of gray fog
    blobA: "bg-amber-300/20",
    blobB: "bg-sky-300/20",

    // 🎯 clearer hierarchy (not pure gray text)
    titleAccent: "text-amber-600",
    subtitle: "text-slate-500",
    text: "text-slate-900",
    paragraph: "text-slate-600",

    // 🧠 more "designed" buttons (not flat black/white)
    primaryBtn:
      "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-amber-500/20",

    secondaryBtn:
      "bg-white/60 backdrop-blur border border-amber-200 text-amber-700",

    neutralBtn:
      "bg-white/40 backdrop-blur border border-slate-200 text-slate-700",

    // 🧩 better surface layering (important for cards/UI depth)
    fillPrimary: "bg-white/70 backdrop-blur",
    fillSecondary: "bg-amber-100/60",
    fillNeutral: "bg-slate-100/60"
  },

  gardenSerenity: {
    bg: "bg-gradient-to-br from-slate-950 via-emerald-950 to-black",
    blobA: "bg-emerald-500/20",
    blobB: "bg-green-500/15",
    titleAccent: "text-emerald-400",
    subtitle: "text-slate-300",
    text: "text-white",
    paragraph: "text-slate-300",
    primaryBtn:
      "bg-gradient-to-r from-emerald-500 to-green-500 text-black shadow-emerald-500/30",
    secondaryBtn: "bg-emerald-500/10 border-emerald-400/30 text-emerald-300",
    neutralBtn: "bg-white/5 border-slate-700 text-slate-200",
    fillPrimary: "bg-black/10",
    fillSecondary: "bg-emerald-500/20",
    fillNeutral: "bg-white/10"
  },

  scholarlyTwilight: {
    bg: "bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900",
    blobA: "bg-purple-500/20",
    blobB: "bg-fuchsia-500/15",
    titleAccent: "text-purple-400",
    subtitle: "text-slate-300",
    text: "text-white",
    paragraph: "text-slate-300",
    primaryBtn:
      "bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-purple-500/30",
    secondaryBtn: "bg-purple-500/10 border-purple-400/30 text-purple-300",
    neutralBtn: "bg-white/5 border-slate-700 text-slate-200",
    fillPrimary: "bg-white/10",
    fillSecondary: "bg-purple-500/20",
    fillNeutral: "bg-white/10"
  }
};

// Freeze for better inference stability in JS
Object.freeze(THEMES);

/**
 * @typedef {keyof typeof THEMES} ThemeKey
 */

/**
 * StyledBackground Component
 * @param {{ theme?: ThemeKey }} props
 */
export default function StyledBackground({ theme = "scholarlyTwilight" }) {
  const t = THEMES[theme] || THEMES.scholarlyTwilight;

  return (
    <div
      className={`relative h-full flex items-center justify-center overflow-hidden ${t.bg}`}
    >
      {/* Floating calm circles */}
      <div className="absolute w-[700px] h-[700px] rounded-full bg-white/5 blur-3xl animate-floatPeace1" />
      <div className="absolute w-[500px] h-[500px] rounded-full bg-white/5 blur-3xl animate-floatPeace2" />
      <div className="absolute w-[400px] h-[400px] rounded-full bg-white/5 blur-3xl animate-floatPeace3" />

      {/* Glow blobs */}
      <div
        className={`absolute w-[600px] h-[600px] ${t.blobA} blur-[150px] rounded-full top-[-180px] left-[-200px] animate-floatSlow`}
      />
      <div
        className={`absolute w-[600px] h-[600px] ${t.blobB} blur-[160px] rounded-full bottom-[-220px] right-[-220px] animate-floatSlow2`}
      />
    </div>
  );
}
