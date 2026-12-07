export type DayThemeType = "christmas-eve" | "christmas" | "new-year" | "vegas";

export interface DayTheme {
  type: DayThemeType;
  label: string;
  startDate: string;
  endDate: string;
  background: string;
  borderColor: string | null;
  textColor: string;
  textShadow: string | null;
  pillIconColor: string;
  cellIconColor: string;
}

const CHAMPAGNE_BUBBLES = "radial-gradient(circle at 20% 30%, rgb(255 255 255 / 0.7) 1.5px, transparent 2px) 0 0 / 14px 14px";
const RIBBON_CROSS =
  "linear-gradient(90deg, transparent 44%, #F2C14E 44%, #F2C14E 56%, transparent 56%), linear-gradient(0deg, transparent 44%, #F2C14E 44%, #F2C14E 56%, transparent 56%)";

export const DAY_THEMES: DayTheme[] = [
  {
    type: "christmas-eve",
    label: "Christmas Eve",
    startDate: "2026-12-24",
    endDate: "2026-12-24",
    background: "#FFF8E6",
    borderColor: "#F1DFAE",
    textColor: "#7A5200",
    textShadow: null,
    pillIconColor: "#B07A00",
    cellIconColor: "#B07A00",
  },
  {
    type: "christmas",
    label: "Christmas",
    startDate: "2026-12-25",
    endDate: "2026-12-25",
    background: `${RIBBON_CROSS}, #C0262D`,
    borderColor: null,
    textColor: "#FFFFFF",
    textShadow: "0 1px 2px rgb(0 0 0 / 0.35)",
    pillIconColor: "#C0262D",
    cellIconColor: "#FFFFFF",
  },
  {
    type: "new-year",
    label: "New Year",
    startDate: "2026-12-31",
    endDate: "2027-01-01",
    background: `${CHAMPAGNE_BUBBLES}, linear-gradient(160deg, #FBF1D6, #EBD08E)`,
    borderColor: "#E2C47A",
    textColor: "#5C4310",
    textShadow: null,
    pillIconColor: "#5C4310",
    cellIconColor: "#5C4310",
  },
  {
    type: "vegas",
    label: "Las Vegas trip",
    startDate: "2027-01-05",
    endDate: "2027-01-10",
    background: "#F6F8FA",
    borderColor: "#E3E8EE",
    textColor: "#9A6B00",
    textShadow: null,
    pillIconColor: "#C2185B",
    cellIconColor: "#C2185B",
  },
];
