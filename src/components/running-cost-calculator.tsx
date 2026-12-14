"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { cn } from "cn";

/** One purifier preset: makers' published power and filter schedule. No prices: the reader types today's price. */
export type CostPreset = {
  slug: string;
  name: string;
  watts: number;
  filterMonths: number;
  filterNote: string;
  /** Amazon search link for the replacement filter, built on the server with the Associates tag. */
  filterHref: string;
};

const CUSTOM = "custom";

function parse(value: string) {
  const n = Number(value.replace(",", "."));
  return Number.isFinite(n) && n >= 0 ? n : null;
}

const money = (n: number) =>
  n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function RunningCostCalculator({ presets }: { presets: CostPreset[] }) {
  const id = useId();
  const first = presets[0];
  const [choice, setChoice] = useState(first?.slug ?? CUSTOM);
  const [watts, setWatts] = useState(String(first?.watts ?? 50));
  const [months, setMonths] = useState(String(first?.filterMonths ?? 12));
  const [filterPrice, setFilterPrice] = useState("");
  const [hours, setHours] = useState("24");
  const [rate, setRate] = useState("0.18");
  const [years, setYears] = useState(3);

  const preset = presets.find((p) => p.slug === choice);

  const pick = (slug: string) => {
    setChoice(slug);
    const p = presets.find((x) => x.slug === slug);
    if (p) {
      setWatts(String(p.watts));
      setMonths(String(p.filterMonths));
    }
    setFilterPrice("");
  };

  const w = parse(watts);
  const m = parse(months);
  const price = parse(filterPrice);
  const h = parse(hours);
  const r = parse(rate);

  const kwhYear = w !== null && h !== null && h <= 24 ? (w * h * 365) / 1000 : null;
  const powerYear = kwhYear !== null && r !== null ? kwhYear * r : null;
  const filtersYear = price !== null && m !== null && m > 0 ? (12 / m) * price : null;
  const totalYear = powerYear !== null && filtersYear !== null ? powerYear + filtersYear : null;

  const field =
    "h-11 w-full rounded-xl border border-input bg-background px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";
  const chip = (active: boolean) =>
    cn(
      "rounded-full border px-4 py-2 text-sm font-medium transition",
      active ? "border-ink bg-ink text-[#f6f1e8]" : "border-border bg-card hover:border-ink/40",
    );

  return (
    <div className="rounded-3xl border border-border bg-card p-5 sm:p-7">
      <label className="text-sm font-medium" htmlFor={`${id}-model`}>
        Purifier
        <select
          id={`${id}-model`}
          className={cn(field, "mt-1.5")}
          value={choice}
          onChange={(e) => pick(e.target.value)}
        >
          {presets.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name}
            </option>
          ))}
          <option value={CUSTOM}>Another purifier (enter its numbers)</option>
        </select>
      </label>
      {preset ? (
        <p className="mt-2 text-xs leading-5 text-muted-foreground">
          {preset.filterNote}{" "}
          <Link href={`/products/${preset.slug}`} className="underline">
            Read the note
          </Link>
        </p>
      ) : null}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-medium" htmlFor={`${id}-price`}>
          Filter price, one replacement ($)
          <input
            id={`${id}-price`}
            inputMode="decimal"
            placeholder="Type today's price"
            className={cn(field, "mt-1.5")}
            value={filterPrice}
            onChange={(e) => setFilterPrice(e.target.value)}
          />
        </label>
        <label className="text-sm font-medium" htmlFor={`${id}-months`}>
          Filter lasts (months)
          <input
            id={`${id}-months`}
            inputMode="decimal"
            className={cn(field, "mt-1.5")}
            value={months}
            onChange={(e) => setMonths(e.target.value)}
          />
        </label>
        <label className="text-sm font-medium" htmlFor={`${id}-watts`}>
          Power (watts)
          <input
            id={`${id}-watts`}
            inputMode="decimal"
            className={cn(field, "mt-1.5")}
            value={watts}
            onChange={(e) => setWatts(e.target.value)}
          />
        </label>
        <label className="text-sm font-medium" htmlFor={`${id}-hours`}>
          Hours a day
          <input
            id={`${id}-hours`}
            inputMode="decimal"
            className={cn(field, "mt-1.5")}
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />
        </label>
        <label className="text-sm font-medium sm:col-span-2" htmlFor={`${id}-rate`}>
          Electricity price ($ per kWh, from your bill)
          <input
            id={`${id}-rate`}
            inputMode="decimal"
            className={cn(field, "mt-1.5")}
            value={rate}
            onChange={(e) => setRate(e.target.value)}
          />
        </label>
      </div>
      {preset ? (
        <p className="mt-3 text-xs leading-5 text-muted-foreground">
          Don&apos;t know the filter price?{" "}
          <a
            href={preset.filterHref}
            data-product={`${preset.name} filter`}
            data-placement="cost-calculator"
            rel="sponsored noopener noreferrer"
            target="_blank"
            className="font-medium text-signal-deep underline"
          >
            See today&apos;s filter price on Amazon ↗
          </a>{" "}
          (paid link). The power figure is the maker&apos;s maximum, on the highest speed. Lower it if you run the
          purifier on auto or low.
        </p>
      ) : (
        <p className="mt-3 text-xs leading-5 text-muted-foreground">
          Find the power in watts and the filter life in the purifier&apos;s manual or on the box.
        </p>
      )}

      <fieldset className="mt-5">
        <legend className="text-sm font-medium">Show the total for</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {[1, 3, 5].map((y) => (
            <button key={y} type="button" className={chip(years === y)} aria-pressed={years === y} onClick={() => setYears(y)}>
              {y} {y === 1 ? "year" : "years"}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 border-t border-border pt-6" aria-live="polite">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground">ELECTRICITY A YEAR</p>
            <p className="font-heading mt-1 text-2xl tracking-tight">
              {powerYear !== null ? `$${money(powerYear)}` : "–"}
            </p>
            {kwhYear !== null ? (
              <p className="text-xs text-muted-foreground">{Math.round(kwhYear)} kWh</p>
            ) : null}
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground">FILTERS A YEAR</p>
            <p className="font-heading mt-1 text-2xl tracking-tight">
              {filtersYear !== null ? `$${money(filtersYear)}` : "–"}
            </p>
            {m !== null && m > 0 ? (
              <p className="text-xs text-muted-foreground">
                {Math.round((12 / m) * 10) / 10} replacements
              </p>
            ) : null}
          </div>
          <div className="col-span-2 sm:col-span-1">
            <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground">
              TOTAL OVER {years} {years === 1 ? "YEAR" : "YEARS"}
            </p>
            <p className="font-heading mt-1 text-2xl tracking-tight text-signal-deep">
              {totalYear !== null ? `$${money(totalYear * years)}` : "–"}
            </p>
            {totalYear !== null ? (
              <p className="text-xs text-muted-foreground">${money(totalYear / 12)} a month</p>
            ) : null}
          </div>
        </div>
        {filtersYear === null ? (
          <p className="mt-4 text-sm text-muted-foreground">
            Type the price of one replacement filter to see the filter cost and the total.
          </p>
        ) : (
          <p className="mt-4 text-xs leading-5 text-muted-foreground">
            Running cost only, not the price of the purifier. Smoke, pets, and cooking can shorten filter life.
          </p>
        )}
      </div>
    </div>
  );
}
