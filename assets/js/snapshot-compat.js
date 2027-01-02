const CLUBS = [
  { tier: "S+", name: "Dominator", officer: "@flo._._.", id: "114037107", target: 330_000_000 },
  { tier: "S+", name: "DomiMommy", officer: "@khinus", id: "556583325", target: 330_000_000 },
  { tier: "S", name: "Dominacion", officer: "@dusky9000", id: "739453372", target: 250_000_000 },
  { tier: "S", name: "Dominance", officer: "@.fabino", id: "955490905", target: 250_000_000 },
  { tier: "S", name: "Dominant", officer: "@emperorofsloth", id: "278155676", target: 250_000_000 },
  { tier: "A+", name: "Dominate", officer: "@reyovalt", id: "147185239", target: 130_000_000 },
  { tier: "A+", name: "Dominare", officer: "@dawamfer", id: "271437041", target: 130_000_000 },
  { tier: "A+", name: "Dominarium", officer: "@daveiscoping", id: "674151584", target: 130_000_000 },
  { tier: "A+", name: "Domineer", officer: "@.stayk", id: "961801794", target: 130_000_000 },
  { tier: "A+", name: "Dominium", officer: "@pandaman3636", id: "449007774", target: 130_000_000 },
  { tier: "A+", name: "Tether", officer: "@im_full_of_beans", id: "127185679", target: 130_000_000 },
  { tier: "A", name: "Domical", officer: "@grimizan", id: "754870359", target: 75_000_000 },
  { tier: "A", name: "Dominante", officer: "@mikufans.", id: "570535790", target: 75_000_000 },
  { tier: "A", name: "Dominion", officer: "@zangona", id: "510137721", target: 75_000_000 },
  { tier: "B+", name: "Domicile", officer: "@mikufans.", id: "387070372", target: 35_000_000 },
  { tier: "B+", name: "Domichill", officer: "@goofyahhclown", id: "918879715", target: 35_000_000 },
];

const MAX_MEMBERS = 30;
const RANKING_CONFIG = [
  { tier: "SS", min: 1, max: 10, icon: "utx_ico_circle_rank_11" },
  { tier: "S+", min: 11, max: 30, icon: "utx_ico_circle_rank_10" },
  { tier: "S", min: 31, max: 100, icon: "utx_ico_circle_rank_09" },
  { tier: "A+", min: 101, max: 500, icon: "utx_ico_circle_rank_08" },
  { tier: "A", min: 501, max: 1000, icon: "utx_ico_circle_rank_07" },
  { tier: "B+", min: 1001, max: 3000, icon: "utx_ico_circle_rank_06" },
  { tier: "B", min: 3001, max: 5000, icon: "utx_ico_circle_rank_05" },
  { tier: "C+", min: 5001, max: 7000, icon: "utx_ico_circle_rank_04" },
  { tier: "C", min: 7001, max: 10000, icon: "utx_ico_circle_rank_03" },
  { tier: "D+", min: 10001, max: 100000, icon: "utx_ico_circle_rank_02" },
  { tier: "D", min: 100001, max: null, icon: "utx_ico_circle_rank_01" },
];
const RANK_ICON_PATH = "./data/rank_pics/";

const TIER_COLORS = {
  "SS": { bg: "#ef444422", border: "#ef4444", text: "#f87171", bar: "#dc2626" },
  "S+": { bg: "#f59e0b22", border: "#f59e0b", text: "#fbbf24", bar: "#d97706" },
  "S": { bg: "#fbbf2422", border: "#fbbf24", text: "#fbbf24", bar: "#f59e0b" },
  "A+": { bg: "#a78bfa22", border: "#a78bfa", text: "#a78bfa", bar: "#7c3aed" },
  "A": { bg: "#34d39922", border: "#34d399", text: "#34d399", bar: "#059669" },
  "B+": { bg: "#60a5fa22", border: "#60a5fa", text: "#60a5fa", bar: "#2563eb" },
  "B": { bg: "#3b82f622", border: "#3b82f6", text: "#60a5fa", bar: "#2563eb" },
  "C+": { bg: "#2dd4bf22", border: "#2dd4bf", text: "#2dd4bf", bar: "#14b8a6" },
  "C": { bg: "#94a3b822", border: "#94a3b8", text: "#94a3b8", bar: "#64748b" },
  "D+": { bg: "#f9731622", border: "#f97316", text: "#f97316", bar: "#ea580c" },
  "D": { bg: "#6b728022", border: "#6b7280", text: "#9ca3af", bar: "#4b5563" },
};

window.__SNAPSHOT_COMPAT__ = {
  clubs: CLUBS,
  maxMembers: MAX_MEMBERS,
  rankingConfig: RANKING_CONFIG,
  rankIconPath: RANK_ICON_PATH,
  tierColors: TIER_COLORS,
};
