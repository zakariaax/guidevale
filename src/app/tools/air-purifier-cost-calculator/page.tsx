import type { Metadata } from "next";
import Link from "next/link";
import { Byline } from "@/components/byline";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { RunningCostCalculator, type CostPreset } from "@/components/running-cost-calculator";
import type { Faq } from "@/data/types";
import { getProduct } from "@/lib/catalog";
import { abs, amazonSearchUrl, formatDeskDate, siteAuthor, siteOrigin } from "@/lib/site";

const PATH = "/tools/air-purifier-cost-calculator";
const UPDATED = "2026-12-14";
const TITLE = "Air purifier running cost calculator: filters plus electricity per year";
const DESCRIPTION =
  "Free air purifier cost calculator. Pick a purifier or enter your own, type today's filter price and your electricity rate, and see what it costs to run per month, per year, and over 3 or 5 years.";

/**
 * Makers' published maximum power and filter schedules, as listed on each Guidevale product note.
 * Where a maker gives a range, the middle is used and the note says so. No prices are stored here:
 * the reader types today's filter price, as Amazon's rules require prices to stay current.
 */
type PresetData = Omit<CostPreset, "name" | "filterHref"> & { query: string };

const presetData: PresetData[] = [
  {
    slug: "levoit-core-300-p",
    watts: 56,
    filterMonths: 7,
    filterNote: "One Core 300-P-RF cartridge. Levoit says replace it every 6 to 8 months, so we use 7.",
    query: "Levoit Core 300-P-RF replacement filter",
  },
  {
    slug: "winix-5530",
    watts: 65,
    filterMonths: 12,
    filterNote: "One Filter Q set (True HEPA plus carbon), replaced about once a year.",
    query: "Winix Filter Q 1712-0123-00",
  },
  {
    slug: "coway-mighty-ap-1512hh",
    watts: 77,
    filterMonths: 12,
    filterNote:
      "HEPA about every 12 months and carbon about every 6. Price a one-year set: 1 HEPA plus 2 carbon filters.",
    query: "Coway AP-1512HH replacement filter set 3304899",
  },
  {
    slug: "blueair-blue-pure-211i-max",
    watts: 46,
    filterMonths: 7.5,
    filterNote: "One particle plus carbon cylinder. Blueair says 6 to 9 months, so we use 7.5.",
    query: "Blueair Blue Pure 211i Max replacement filter",
  },
  {
    slug: "coway-airmega-400",
    watts: 66,
    filterMonths: 9,
    filterNote: "Two Max2 filters per change. Coway says 6 to 12 months, so we use 9. Price the pair.",
    query: "Coway Airmega 400 Max2 replacement filter",
  },
];

const faqs: Faq[] = [
  {
    q: "How much does it cost to run an air purifier per year?",
    a: "Add two things: electricity and filters. A typical purifier uses 35 to 80 watts on its highest speed, about 300 to 700 kWh a year running all day. Filters usually cost one to two replacements a year. Enter your filter price and electricity rate in the calculator for your own total.",
  },
  {
    q: "Which costs more, the electricity or the filters?",
    a: "Often the filters, especially on a lower speed. Running on auto or low uses far less power than the maximum, while the filters still need changing on schedule. That is why the filter price is worth checking before you buy the purifier.",
  },
  {
    q: "How do I work out the electricity cost myself?",
    a: "Multiply the watts by the hours a day, divide by 1,000 for kWh a day, then multiply by 365 and by your price per kWh. A 56-watt purifier running all day at 18 cents uses about 491 kWh a year, about $88.",
  },
  {
    q: "Why does the calculator not show filter prices?",
    a: "Prices change often, and Amazon requires prices shown on sites like ours to stay current. Type today's price from Amazon or the maker's store, and the calculator does the rest.",
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: siteOrigin() ? { canonical: PATH } : undefined,
  openGraph: { title: `${TITLE} · Guidevale`, description: DESCRIPTION, type: "website" },
};

export default function AirPurifierCostCalculatorPage() {
  const presets: CostPreset[] = presetData.flatMap(({ query, ...p }) => {
    const product = getProduct(p.slug);
    return product ? [{ ...p, name: product.name, filterHref: amazonSearchUrl(query).href }] : [];
  });

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Air purifier running cost calculator",
            url: abs(PATH),
            description: DESCRIPTION,
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Any",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            author: { "@type": "Person", name: siteAuthor.name, url: abs(siteAuthor.path) },
            publisher: { "@type": "Organization", name: "Guidevale" },
            dateModified: UPDATED,
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Guidevale", item: abs("/") },
              { "@type": "ListItem", position: 2, name: "Guides", item: abs("/guides") },
              { "@type": "ListItem", position: 3, name: "Air purifier running cost calculator", item: abs(PATH) },
            ],
          },
        ]}
      />
      <p className="text-sm text-muted-foreground">
        <Link href="/guides" className="hover:underline">
          Guides
        </Link>{" "}
        /{" "}
        <Link href="/categories/air" className="hover:underline">
          Air
        </Link>
      </p>
      <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-signal">
        FREE TOOL · UPDATED {formatDeskDate(UPDATED).toUpperCase()}
      </p>
      <h1 className="font-heading mt-3 text-4xl leading-[1.1] tracking-tight sm:text-5xl">
        Air purifier running cost calculator
      </h1>
      <p className="mt-4 text-lg leading-8 text-muted-foreground">
        What a purifier costs after you buy it: filters plus electricity, per month, per year, and over several years. Pick
        a purifier, type today&apos;s filter price and your electricity rate.
      </p>
      <Byline className="mt-4" />

      <div className="mt-8">
        <RunningCostCalculator presets={presets} />
      </div>

      <div className="mt-12 space-y-5 text-[1.05rem] leading-8">
        <h2 className="font-heading text-3xl tracking-tight">How the calculator works</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Electricity:</strong> watts × hours a day × 365 ÷ 1,000 gives kWh a year, multiplied by your price per
            kWh. The preset watts are each maker&apos;s maximum, on the highest speed, so the result is the most it should
            cost.
          </li>
          <li>
            <strong>Filters:</strong> 12 ÷ the filter life in months gives the replacements a year, multiplied by the price
            you type.
          </li>
          <li>
            <strong>Not included:</strong> the price of the purifier itself, and washable pre-filters, which you clean
            rather than buy.
          </li>
        </ul>

        <h2 className="font-heading pt-4 text-3xl tracking-tight">Ways to spend less</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            Buy a purifier sized for the room, so it can run on low. Check with the{" "}
            <Link href="/tools/air-purifier-size-calculator" className="text-signal underline underline-offset-2">
              air purifier size calculator
            </Link>
            .
          </li>
          <li>Use auto mode, and close the door to the room you are cleaning.</li>
          <li>
            Clean the pre-filter every 2 to 4 weeks so the main filter lasts longer. The full schedule is in{" "}
            <Link href="/guides/how-often-to-change-air-purifier-filter" className="text-signal underline underline-offset-2">
              How often to change an air purifier filter
            </Link>
            .
          </li>
          <li>
            Compare power before you buy: the table in{" "}
            <Link href="/guides/air-purifier-electricity-cost" className="text-signal underline underline-offset-2">
              How much electricity does an air purifier use?
            </Link>{" "}
            lists each model.
          </li>
        </ul>
        <p className="text-sm leading-6 text-muted-foreground">
          Power and filter schedules are the makers&apos; published figures, as listed on each Guidevale product note.
          Where a maker gives a range, the calculator uses the middle and says so. Guidevale did not test these units.
        </p>
      </div>

      <section className="mt-12">
        <h2 className="font-heading text-3xl tracking-tight">Questions</h2>
        <FaqList faqs={faqs} />
      </section>
    </article>
  );
}
