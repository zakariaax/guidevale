/**
 * Smoke CADR (cubic feet per minute) for each air purifier on the shelf, used
 * by the air purifier size calculator. Figures match the product notes:
 * makers' published numbers, and where a maker gives one overall CADR rather
 * than a smoke figure, that number is used and `note` says so.
 */
export type PurifierSizing = {
  slug: string;
  smokeCadr: number;
  note?: string;
};

export const purifierSizing: PurifierSizing[] = [
  { slug: "levoit-core-200s", smokeCadr: 90, note: "Levoit's overall CADR" },
  { slug: "levoit-core-300-p", smokeCadr: 143 },
  { slug: "winix-5500-2", smokeCadr: 232 },
  { slug: "coway-mighty-ap-1512hh", smokeCadr: 233 },
  { slug: "levoit-vital-200s", smokeCadr: 250, note: "Levoit's overall CADR" },
  { slug: "winix-5530", smokeCadr: 253 },
  { slug: "coway-airmega-400", smokeCadr: 328, note: "older Coway sheet" },
  { slug: "blueair-blue-pure-211i-max", smokeCadr: 410 },
];
