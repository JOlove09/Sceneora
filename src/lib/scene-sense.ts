export type SceneMood = "comfort" | "thrill" | "emotional" | "wonder" | "laugh" | "mystery";
export type SceneIntensity = "gentle" | "balanced" | "intense";
export type SceneDuration = "90" | "120" | "180" | "any";

export const SENSE_MOODS: {
  id: SceneMood;
  label: string;
  subline: string;
  genres: number[];
  theme: string;
}[] = [
  { id: "comfort", label: "Comforting", subline: "Soft, warm, familiar", genres: [35, 10751, 16, 10749], theme: "comfort and connection" },
  { id: "thrill", label: "Adrenaline", subline: "Fast-moving, high stakes", genres: [28, 53, 12, 80], theme: "adventure and tension" },
  { id: "emotional", label: "Feel everything", subline: "Moving, memorable stories", genres: [18, 10749, 36, 10402], theme: "human drama and emotion" },
  { id: "wonder", label: "Wonder", subline: "Escape to another world", genres: [878, 14, 12, 16], theme: "imagination and discovery" },
  { id: "laugh", label: "Lighthearted", subline: "A little joy goes a long way", genres: [35, 16, 10751, 10402], theme: "humour and playfulness" },
  { id: "mystery", label: "Unravel something", subline: "Clues, secrets, surprises", genres: [9648, 53, 80, 18], theme: "suspense and mystery" },
];

export const SCENE_COUNTRIES = [
  { code: "IN", name: "India" },
  { code: "JP", name: "Japan" },
  { code: "KR", name: "South Korea" },
  { code: "FR", name: "France" },
  { code: "IT", name: "Italy" },
  { code: "ES", name: "Spain" },
  { code: "US", name: "United States" },
  { code: "GB", name: "United Kingdom" },
  { code: "DE", name: "Germany" },
  { code: "BR", name: "Brazil" },
  { code: "MX", name: "Mexico" },
  { code: "TR", name: "Türkiye" },
] as const;

export const isMood = (v: string | null): v is SceneMood => SENSE_MOODS.some(m => m.id === v);
export const isIntensity = (v: string | null): v is SceneIntensity => v === "gentle" || v === "balanced" || v === "intense";
export const isDuration = (v: string | null): v is SceneDuration => v === "90" || v === "120" || v === "180" || v === "any";
export const validCountry = (v: string | null): v is string => v === null || /^[A-Z]{2}$/.test(v);
export const countryName = (code: string) => {
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(code) || code;
  } catch { return code; }
};
export function flagEmoji(country: string) {
  return /^[A-Z]{2}$/.test(country)
    ? Array.from(country, letter => String.fromCodePoint(127397 + letter.charCodeAt(0))).join("")
    : "🎬";
}
