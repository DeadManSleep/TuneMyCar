import {
  Circle,
  Gauge,
  PaintBucket,
  Layers,
  Lightbulb,
  Car,
  type LucideIcon,
} from 'lucide-react';

export type TuneCategoryId =
  | 'felgen'
  | 'tieferlegung'
  | 'lack'
  | 'scheiben'
  | 'beleuchtung'
  | 'bodykit';

export interface TuneCategory {
  id: TuneCategoryId;
  label: string;
  icon: LucideIcon;
  accent: string;
  description: string;
}

export const tuneCategories: TuneCategory[] = [
  {
    id: 'felgen',
    label: 'Felgen',
    icon: Circle,
    accent: 'from-blue-500/20 to-blue-500/5',
    description: 'Wähle Felgengröße, Design und Farbe.',
  },
  {
    id: 'tieferlegung',
    label: 'Tieferlegung',
    icon: Gauge,
    accent: 'from-emerald-500/20 to-emerald-500/5',
    description: 'Stelle die Fahrwerkshöhe ein.',
  },
  {
    id: 'lack',
    label: 'Lack',
    icon: PaintBucket,
    accent: 'from-rose-500/20 to-rose-500/5',
    description: 'Wähle Lackfarbe und Finish.',
  },
  {
    id: 'scheiben',
    label: 'Scheiben',
    icon: Layers,
    accent: 'from-cyan-500/20 to-cyan-500/5',
    description: 'Tönung und Folierung der Scheiben.',
  },
  {
    id: 'beleuchtung',
    label: 'Beleuchtung',
    icon: Lightbulb,
    accent: 'from-amber-500/20 to-amber-500/5',
    description: 'LEDs, Hella und Unterbodenbeleuchtung.',
  },
  {
    id: 'bodykit',
    label: 'Bodykit',
    icon: Car,
    accent: 'from-violet-500/20 to-violet-500/5',
    description: 'Frontlip, Diffusor und Verbreiterungen.',
  },
];

export type TuningStyleId = 'oem' | 'sport' | 'showcar' | 'jdm' | 'clean' | 'race';

export interface TuningStyle {
  id: TuningStyleId;
  label: string;
}

export const tuningStyles: TuningStyle[] = [
  { id: 'oem', label: 'OEM+' },
  { id: 'sport', label: 'Sport' },
  { id: 'showcar', label: 'Showcar' },
  { id: 'jdm', label: 'JDM' },
  { id: 'clean', label: 'Clean' },
  { id: 'race', label: 'Race' },
];

export type BudgetId = '500' | '1500' | '5000' | 'unlimited';

export interface Budget {
  id: BudgetId;
  label: string;
}

export const budgets: Budget[] = [
  { id: '500', label: 'bis 500 €' },
  { id: '1500', label: '500–1.500 €' },
  { id: '5000', label: '1.500–5.000 €' },
  { id: 'unlimited', label: 'unbegrenzt' },
];

export type UsageId = 'daily' | 'weekend' | 'show';

export interface Usage {
  id: UsageId;
  label: string;
}

export const usages: Usage[] = [
  { id: 'daily', label: 'Alltag' },
  { id: 'weekend', label: 'Wochenendauto' },
  { id: 'show', label: 'Showcar' },
];

export interface BuildAnswers {
  style: TuningStyle | null;
  budget: Budget | null;
  usage: Usage | null;
}

export interface BuildResult {
  styleName: string;
  description: string;
  wheels: string;
  lowering: string;
  paint: string;
  bodykit: string;
  totalCost: string;
}

const styleResults: Record<TuningStyleId, BuildResult> = {
  oem: {
    styleName: 'OEM+',
    description:
      'Dezent und hochwertig. Perfekte Harmonie mit der Serie, aber mit sorgfältig ausgewählten Details, die den Charakter deines Autos unterstreichen.',
    wheels: 'BBS RI-D 18" in Silber',
    lowering: 'H&R Gewindefahrwerk 30/30 mm',
    paint: 'Orig. Farbe, versiegelt mit Keramikbeschichtung',
    bodykit: 'Dezent: Seitenschweller OEM-Style',
    totalCost: 'ca. 2.800 €',
  },
  sport: {
    styleName: 'Sport',
    description:
      'Dynamisch und aggressiv. Ein Setup, das auf der Straße ebenso gut aussieht wie auf der Strecke. Klare Linien, markante Akzente.',
    wheels: 'OZ Racing Leggera 19"',
    lowering: 'KW Variant 3 Gewindefahrwerk 40/40 mm',
    paint: 'Tiefschwarz Metallic mit Kontraststreifen',
    bodykit: 'Frontlip & Heckdiffusor in Carbon-Optik',
    totalCost: 'ca. 4.200 €',
  },
  showcar: {
    styleName: 'Showcar',
    description:
      'Maximaler Wow-Effekt. Jedes Detail auf Perfektion getrimmt — für die Bühne und die nächste Messe.',
    wheels: 'Vossen HC-2 20" in Schwarz matt',
    lowering: 'Airride Performance 60/60 mm',
    paint: 'Sonderlack: Kirschrot Candy mit Klarlack',
    bodykit: 'Komplettes Widebody-Kit mit Kotflügelverbreiterung',
    totalCost: 'ca. 8.900 €',
  },
  jdm: {
    styleName: 'JDM',
    description:
      'Japanische Tuning-Kultur pur. Bronze Felgen, markante Frontbar und der Spirit der Tokio-Szene.',
    wheels: 'Rays TE37 18" in Bronze',
    lowering: 'BC Racing BR 35/35 mm',
    paint: 'Mazda-Spirited Green Metallic',
    bodykit: 'Trust/GReddy Frontbar & Canards',
    totalCost: 'ca. 3.600 €',
  },
  clean: {
    styleName: 'Clean',
    description:
      'Reduziert auf das Wesentliche. Ein harmonisches Gesamtbild ohne Ablenkung — der Inbegriff von Understatement.',
    wheels: 'Rotiform LSR 19" in Silber poliert',
    lowering: 'H&R Federn 25/25 mm',
    paint: 'Einheitlich in Wagenfarbe lackiert',
    bodykit: 'Minimal: Spiegelkappen & Grill in Wagenfarbe',
    totalCost: 'ca. 2.100 €',
  },
  race: {
    styleName: 'Race',
    description:
      'Funktional und kompromisslos. Aerodynamik und Performance stehen im Mittelpunkt — inspiriert von der Rennstrecke.',
    wheels: 'Enkei RPF1 18" in Schwarz',
    lowering: 'KW Clubsport 3-Way 50/50 mm',
    paint: 'Satin-Folie mit Rennummern',
    bodykit: 'GT-Wing, Diffusor & Unterboden-Verkleidung',
    totalCost: 'ca. 6.400 €',
  },
};

export type BuildStageId = 'original' | 'stage1' | 'stage2' | 'final';

export interface BuildStage {
  id: BuildStageId;
  label: string;
  description: string;
}

export const buildStages: BuildStage[] = [
  { id: 'original', label: 'Original', description: 'Serie — unverändert' },
  { id: 'stage1', label: 'Stage 1', description: 'Erste Modifikationen' },
  { id: 'stage2', label: 'Stage 2', description: 'Fortgeschrittenes Tuning' },
  { id: 'final', label: 'Final Build', description: 'Kompletter Umbau' },
];

export interface SavedBuild {
  id: string;
  vehicleId: string;
  stage: BuildStageId;
  photo: string;
  wheels: string;
  lowering: string;
  paint: string;
  bodykit: string;
  cost: string;
  date: string;
  createdAt: number;
}

export function formatBuildDate(timestamp: number): string {
  try {
    return new Intl.DateTimeFormat('de-DE', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(timestamp));
  } catch {
    return new Date(timestamp).toLocaleDateString();
  }
}

export function buildResultToSaved(
  result: BuildResult,
  vehicleId: string,
  photo: string,
  stage: BuildStageId,
): SavedBuild {
  const now = Date.now();
  return {
    id: crypto.randomUUID(),
    vehicleId,
    stage,
    photo,
    wheels: result.wheels,
    lowering: result.lowering,
    paint: result.paint,
    bodykit: result.bodykit,
    cost: result.totalCost,
    date: formatBuildDate(now),
    createdAt: now,
  };
}

export function generateBuildResult(answers: BuildAnswers): BuildResult {
  const fallback: BuildResult = {
    styleName: 'Sport',
    description: 'Dynamisch und aggressiv. Klare Linien, markante Akzente.',
    wheels: 'OZ Racing Leggera 19"',
    lowering: 'KW Variant 3 Gewindefahrwerk 40/40 mm',
    paint: 'Tiefschwarz Metallic mit Kontraststreifen',
    bodykit: 'Frontlip & Heckdiffusor in Carbon-Optik',
    totalCost: 'ca. 4.200 €',
  };
  if (!answers.style) return fallback;
  return styleResults[answers.style.id] ?? fallback;
}
