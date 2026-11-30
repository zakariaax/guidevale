"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { cn } from "cn";

export type CalculatorPurifier = {
  slug: string;
  name: string;
  smokeCadr: number;
  note?: string;
};

type Unit = "ft" | "m";
type Goal = "everyday" | "heavy";

const FT_PER_M = 3.28084;

/** Air changes per hour behind each goal. 4.8 matches AHAM's room sizing; 7.5 makes the CADR equal the floor area under an 8-foot ceiling. */
const GOALS: Record<Goal, { label: string; hint: string; ach: number }> = {
  everyday: {
    label: "Everyday, allergies, pets",
    hint: "About 4.8 air changes an hour, the rate AHAM uses for its room sizes.",
    ach: 4.8,
  },
  heavy: {
    label: "Wildfire smoke or severe allergies",
    hint: "About 7.5 air changes an hour. Under an 8-foot ceiling, that is a CADR equal to the floor area.",
    ach: 7.5,
  },
};

function parse(value: string) {
  const n = Number(value.replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : null;
}

export function PurifierCalculator({ purifiers }: { purifiers: CalculatorPurifier[] }) {
  const id = useId();
  const [unit, setUnit] = useState<Unit>("ft");
  const [length, setLength] = useState("12");
  const [width, setWidth] = useState("14");
  const [height, setHeight] = useState("8");
  const [goal, setGoal] = useState<Goal>("everyday");

  const switchUnit = (next: Unit) => {
    if (next === unit) return;
    const convert = (v: string) => {
      const n = parse(v);
      if (n === null) return v;
      const out = next === "m" ? n / FT_PER_M : n * FT_PER_M;
      return String(Math.round(out * 10) / 10);
    };
    setLength(convert(length));
    setWidth(convert(width));
    setHeight(convert(height));
    setUnit(next);
  };

  const l = parse(length);
  const w = parse(width);
  const h = parse(height);
  const toFt = unit === "m" ? FT_PER_M : 1;

  let result: null | {
    areaFt: number;
    areaShown: string;
    cadr: number;
    fits: CalculatorPurifier[];
    pair: CalculatorPurifier[] | null;
  } = null;

  if (l && w && h && l * toFt <= 200 && w * toFt <= 200 && h * toFt <= 30) {
    const areaFt = l * w * toFt * toFt;
    const volumeFt = areaFt * h * toFt;
    const cadr = Math.ceil((volumeFt * GOALS[goal].ach) / 60);
    const fits = purifiers
      .filter((p) => p.smokeCadr >= cadr)
      .sort((a, b) => a.smokeCadr - b.smokeCadr)
      .slice(0, 3);
    let pair: CalculatorPurifier[] | null = null;
    if (fits.length === 0) {
      const sorted = [...purifiers].sort((a, b) => b.smokeCadr - a.smokeCadr);
      const biggest = sorted[0];
      const second = [...purifiers]
        .sort((a, b) => a.smokeCadr - b.smokeCadr)
        .find((p) => biggest.smokeCadr + p.smokeCadr >= cadr);
      pair = second ? [biggest, second] : null;
    }
    const areaShown =
      unit === "m"
        ? `${Math.round(l * w * 10) / 10} m² (${Math.round(areaFt)} sq ft)`
        : `${Math.round(areaFt)} sq ft`;
    result = { areaFt, areaShown, cadr, fits, pair };
  }

  const achFor = (p: CalculatorPurifier) => {
    if (!l || !w || !h) return null;
    const volumeFt = l * w * h * toFt * toFt * toFt;
    return Math.round(((p.smokeCadr * 60) / volumeFt) * 10) / 10;
  };

  const field =
    "h-11 w-full rounded-xl border border-input bg-background px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";
  const chip = (active: boolean) =>
    cn(
      "rounded-full border px-4 py-2 text-sm font-medium transition",
      active
        ? "border-ink bg-ink text-[#f6f1e8]"
        : "border-border bg-card hover:border-ink/40",
    );

  return (
    <div className="rounded-3xl border border-border bg-card p-5 sm:p-7">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Units">
        <span className="mr-1 text-sm text-muted-foreground">Units</span>
        <button type="button" className={chip(unit === "ft")} aria-pressed={unit === "ft"} onClick={() => switchUnit("ft")}>
          Feet
        </button>
        <button type="button" className={chip(unit === "m")} aria-pressed={unit === "m"} onClick={() => switchUnit("m")}>
          Meters
        </button>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        <label className="text-sm font-medium" htmlFor={`${id}-l`}>
          Length ({unit})
          <input id={`${id}-l`} inputMode="decimal" className={cn(field, "mt-1.5")} value={length} onChange={(e) => setLength(e.target.value)} />
        </label>
        <label className="text-sm font-medium" htmlFor={`${id}-w`}>
          Width ({unit})
          <input id={`${id}-w`} inputMode="decimal" className={cn(field, "mt-1.5")} value={width} onChange={(e) => setWidth(e.target.value)} />
        </label>
        <label className="text-sm font-medium" htmlFor={`${id}-h`}>
          Ceiling ({unit})
          <input id={`${id}-h`} inputMode="decimal" className={cn(field, "mt-1.5")} value={height} onChange={(e) => setHeight(e.target.value)} />
        </label>
      </div>

      <fieldset className="mt-5">
        <legend className="text-sm font-medium">What is it for?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {(Object.keys(GOALS) as Goal[]).map((g) => (
            <button key={g} type="button" className={chip(goal === g)} aria-pressed={goal === g} onClick={() => setGoal(g)}>
              {GOALS[g].label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">{GOALS[goal].hint}</p>
      </fieldset>

      <div className="mt-6 border-t border-border pt-6" aria-live="polite">
        {!result ? (
          <p className="text-sm text-muted-foreground">
            Enter the room&apos;s length, width, and ceiling height to see the size you need.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground">ROOM</p>
                <p className="font-heading mt-1 text-2xl tracking-tight">{result.areaShown}</p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground">SMOKE CADR NEEDED</p>
                <p className="font-heading mt-1 text-2xl tracking-tight">{result.cadr}+ CFM</p>
              </div>
            </div>

            {result.fits.length > 0 ? (
              <>
                <p className="mt-6 text-sm font-medium">Purifiers on our shelf that are big enough, smallest first:</p>
                <ul className="mt-3 space-y-2">
                  {result.fits.map((p, i) => (
                    <li key={p.slug}>
                      <Link
                        href={`/products/${p.slug}`}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-border px-4 py-3 transition hover:border-signal/50"
                      >
                        <span>
                          <span className="font-medium">{p.name}</span>
                          {i === 0 ? (
                            <span className="ml-2 rounded-full bg-[#e3efe8] px-2 py-0.5 text-[11px] font-semibold text-pine">
                              CLOSEST FIT
                            </span>
                          ) : null}
                          <span className="block text-xs text-muted-foreground">
                            Smoke CADR {p.smokeCadr}
                            {p.note ? ` (${p.note})` : ""} · about {achFor(p)} air changes an hour in this room
                          </span>
                        </span>
                        <span className="text-sm font-semibold text-signal" aria-hidden="true">
                          Read →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs leading-5 text-muted-foreground">
                  Between two sizes? Go up. A bigger purifier on a low speed is quieter than a small one on high.
                </p>
              </>
            ) : (
              <div className="mt-6 rounded-2xl bg-secondary p-4 text-sm leading-6">
                <p className="font-medium">No single purifier on our shelf is big enough for this room.</p>
                <p className="mt-1 text-muted-foreground">
                  Use two purifiers whose CADRs add up to at least {result.cadr}, placed at opposite ends of the space
                  {result.pair ? (
                    <>
                      , for example the{" "}
                      <Link className="underline" href={`/products/${result.pair[0].slug}`}>
                        {result.pair[0].name}
                      </Link>{" "}
                      and the{" "}
                      <Link className="underline" href={`/products/${result.pair[1].slug}`}>
                        {result.pair[1].name}
                      </Link>
                    </>
                  ) : null}
                  . Or close doors and clean the room you spend the most time in.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
