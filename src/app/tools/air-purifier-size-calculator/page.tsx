import type { Metadata } from "next";
import Link from "next/link";
import { Byline } from "@/components/byline";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { PurifierCalculator, type CalculatorPurifier } from "@/components/purifier-calculator";
import { SuggestionForm } from "@/components/suggestion-form";
import type { Faq } from "@/data/types";
import { purifierSizing } from "@/data/purifier-sizing";
import { getProduct } from "@/lib/catalog";
import { abs, formatDeskDate, siteAuthor, siteOrigin } from "@/lib/site";

const PATH = "/tools/air-purifier-size-calculator";
const UPDATED = "2026-12-05";
const TITLE = "Air purifier room size calculator: what CADR does your room need?";
const DESCRIPTION =
  "Free air purifier size calculator. Enter your room's length, width, and ceiling height to get the CADR you need for everyday air, allergies, pets, or wildfire smoke, and the purifiers that fit.";

const sizeTable: [number, number, number][] = [
  [100, 64, 100],
  [150, 96, 150],
  [200, 128, 200],
  [250, 160, 250],
  [300, 192, 300],
  [400, 256, 400],
  [500, 320, 500],
];

const faqs: Faq[] = [
  {
    q: "How do I measure my room for an air purifier?",
    a: "Measure the floor's length and width in feet, wall to wall, and multiply them for the square footage. Measure the ceiling height too, since a high ceiling means more air. In an open plan, measure the whole connected space the air moves through, not just the corner where the purifier will sit.",
  },
  {
    q: "What size air purifier do I need for a 250 square foot room?",
    a: "Under an 8-foot ceiling, look for a smoke CADR of about 160 for everyday air, allergies, and pets, or about 250 for heavy wildfire smoke.",
  },
  {
    q: "How do I know what size air purifier I need?",
    a: "Multiply the room's length by its width to get the floor area, then choose a purifier whose smoke CADR is at least about two-thirds of that number under an 8-foot ceiling. That gives about 4.8 air changes an hour. The calculator does the math for any ceiling height.",
  },
  {
    q: "What CADR do I need for a 12 by 12 room?",
    a: "A 12 by 12 room is 144 square feet. Under an 8-foot ceiling, that needs a smoke CADR of about 93 for everyday air and allergies, or about 144 for heavy wildfire smoke.",
  },
  {
    q: "What CADR do I need for a 300 square foot room?",
    a: "Under an 8-foot ceiling, about 192 for everyday air and allergies, and about 300 for heavy wildfire smoke.",
  },
  {
    q: "Why does the calculator use the smoke CADR?",
    a: "Smoke particles are the smallest of the three CADR tests, so the smoke figure is the most demanding and usually the lowest. A purifier that meets your room's need on smoke will also cover dust and pollen.",
  },
  {
    q: "Does ceiling height matter?",
    a: "Yes. A higher ceiling means more air to clean, so you need more CADR for the same floor area. Most sizing charts assume 8 feet. Enter your real ceiling height and the calculator adjusts.",
  },
  {
    q: "Is a bigger air purifier always better?",
    a: "Within reason, yes. A purifier with more CADR than the room needs can run on a lower, quieter speed and still clean the air well. The trade-offs are price, floor space, and filter cost.",
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: siteOrigin() ? { canonical: PATH } : undefined,
  openGraph: { title: `${TITLE} · Guidevale`, description: DESCRIPTION, type: "website" },
};

export default function AirPurifierCalculatorPage() {
  const purifiers: CalculatorPurifier[] = purifierSizing.flatMap((s) => {
    const product = getProduct(s.slug);
    return product ? [{ slug: s.slug, name: product.name, smokeCadr: s.smokeCadr, note: s.note }] : [];
  });

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Air purifier size calculator",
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
              { "@type": "ListItem", position: 3, name: "Air purifier size calculator", item: abs(PATH) },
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
        Air purifier size calculator
      </h1>
      <p className="mt-4 text-lg leading-8 text-muted-foreground">
        Enter your room and what you need the purifier for. You get the clean air delivery rate (CADR) the room needs, and
        the purifiers on our shelf that are big enough for it.
      </p>
      <Byline className="mt-4" />

      <div className="mt-8">
        <PurifierCalculator purifiers={purifiers} />
        <SuggestionForm
          origin={siteOrigin() || "https://guidevale.com"}
          subject="Calculator suggestion from guidevale.com"
          redirectPath={`${PATH}/thanks`}
          title="Missing something in the calculator? Tell us"
          intro="We built this calculator for readers, and we would like it to answer your real question. Tell us what you hoped to find, and we will consider adding it."
        />
      </div>

      <div className="mt-12 space-y-5 text-[1.05rem] leading-8">
        <h2 className="font-heading text-3xl tracking-tight">How the calculator works</h2>
        <p>
          A purifier cleans a room by pushing its air through the filters again and again. The number that matters is how
          many times an hour it can do that, called air changes per hour. The calculator works out the room&apos;s volume
          from the length, width, and ceiling height, then the CADR needed to reach your goal:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Everyday, allergies, pets:</strong> about 4.8 air changes an hour, the rate behind AHAM&apos;s
            suggested room sizes. Under an 8-foot ceiling that is a CADR of about two-thirds of the floor area, the same
            rule the EPA gives for smoke.
          </li>
          <li>
            <strong>Wildfire smoke or severe allergies:</strong> about 7.5 air changes an hour. Under an 8-foot ceiling that
            is a CADR equal to the floor area, which is what the EPA suggests aiming for in heavy smoke.
          </li>
        </ul>
        <p>
          The formula is CADR = length × width × ceiling height × air changes per hour ÷ 60, all in feet. The purifier
          suggestions compare that number with each machine&apos;s smoke CADR, the most demanding of the three ratings.
        </p>

        <h2 className="font-heading pt-4 text-3xl tracking-tight">How to measure your room for an air purifier</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Floor area:</strong> measure the length and width in feet, wall to wall, and multiply them. A 12 by 14
            foot bedroom is 168 square feet.
          </li>
          <li>
            <strong>Ceiling height:</strong> measure it too. Most charts assume 8 feet; a 10-foot ceiling holds 25 percent
            more air, so it needs 25 percent more CADR.
          </li>
          <li>
            <strong>Open plans:</strong> measure the whole connected space the air moves through, such as a kitchen and
            living room together, not only the spot where the purifier will stand.
          </li>
          <li>
            <strong>Doors:</strong> if you will keep the door closed, size for that room alone. If it stays open to a
            hallway, size up.
          </li>
        </ul>

        <h2 className="font-heading pt-4 text-3xl tracking-tight">Air purifier room size chart</h2>
        <p>
          Quick answers for an 8-foot ceiling, using the same math as the calculator. Pick a purifier whose smoke CADR is at
          least the number in the column that fits your goal.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-base">
            <caption className="sr-only">CADR needed by room size, 8-foot ceiling</caption>
            <thead>
              <tr className="border-b border-border">
                <th className="py-2 pr-4 font-semibold">Room size</th>
                <th className="py-2 pr-4 font-semibold">Everyday, allergies, pets</th>
                <th className="py-2 font-semibold">Wildfire smoke</th>
              </tr>
            </thead>
            <tbody>
              {sizeTable.map(([area, everyday, smoke]) => (
                <tr key={area} className="border-b border-border/60">
                  <td className="py-2 pr-4">{area} sq ft</td>
                  <td className="py-2 pr-4">CADR {everyday}+</td>
                  <td className="py-2">CADR {smoke}+</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="font-heading pt-4 text-3xl tracking-tight">Why not use the room size on the box?</h2>
        <p>
          Many listings print a coverage figure four or five times larger than the room a purifier can actually keep clean,
          because it assumes the air is changed only once an hour. That is the main reason purifiers end up too small. Our
          longer explanation is{" "}
          <Link href="/guides/how-to-choose-an-air-purifier" className="text-signal underline underline-offset-2">
            How to choose an air purifier
          </Link>
          .
        </p>

        <h2 className="font-heading pt-4 text-3xl tracking-tight">Next steps</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            New to purifiers? Start with{" "}
            <Link href="/guides/how-to-choose-an-air-purifier" className="text-signal underline underline-offset-2">
              How to choose an air purifier
            </Link>
            .
          </li>
          <li>
            Buying for smoke? Read{" "}
            <Link href="/guides/air-purifier-wildfire-smoke" className="text-signal underline underline-offset-2">
              Air purifier for wildfire smoke
            </Link>
            .
          </li>
          <li>
            Bedroom or living room? See{" "}
            <Link href="/guides/best-air-purifier-small-bedroom" className="text-signal underline underline-offset-2">
              the best purifier for a small bedroom
            </Link>{" "}
            and{" "}
            <Link href="/guides/best-air-purifier-living-room" className="text-signal underline underline-offset-2">
              for a living room
            </Link>
            .
          </li>
        </ul>
        <p className="text-sm leading-6 text-muted-foreground">
          CADR figures are the makers&apos; published numbers, as listed on each Guidevale product note. Where a maker
          gives one overall CADR instead of a smoke figure, we use that number and say so. The calculator is a sizing
          guide, not a guarantee of air quality. Guidevale did not test these units.
        </p>
      </div>

      <section className="mt-12">
        <h2 className="font-heading text-3xl tracking-tight">Questions</h2>
        <FaqList faqs={faqs} />
      </section>
    </article>
  );
}
