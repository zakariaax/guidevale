import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { abs, siteAuthor, siteOrigin, siteSocial } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Guidevale",
  description:
    "Guidevale is a plain guide to choosing an air purifier, written by Zakaria Z. How the desk works, where the numbers come from, and how it makes money.",
  alternates: siteOrigin() ? { canonical: "/about" } : undefined,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About Guidevale",
          url: abs("/about"),
          mainEntity: {
            "@type": "Person",
            name: siteAuthor.name,
            url: abs(siteAuthor.path),
            sameAs: siteAuthor.sameAs,
            worksFor: {
              "@type": "Organization",
              name: "Guidevale",
              url: abs("/"),
              email: "contact@guidevale.com",
              sameAs: [siteSocial.x],
            },
          },
        }}
      />
      <p className="text-xs font-semibold tracking-[0.18em] text-signal">ABOUT</p>
      <h1 className="font-heading mt-3 text-4xl tracking-tight sm:text-5xl">
        A short list, and the reason behind it
      </h1>
      <div className="mt-6 space-y-5 text-[1.05rem] leading-8">
        <p>
          Guidevale covers air purifiers and nothing else. It exists for one
          moment: you have narrowed it down to two or three models, every listing says it is the best, and you want
          someone to tell you which one fits your room, your budget, and your
          habits.
        </p>
        <p>
          The list stays short on purpose. Every purifier on it is one people
          keep buying, and every note answers the same three questions:
          who it is for, who should skip it, and what to check before you open
          Amazon.
        </p>

        <h2 className="font-heading pt-4 text-3xl tracking-tight">Who writes it</h2>
        <p>
          I&apos;m Zakaria, based in Tangier. I started Guidevale because
          choosing the right product online is harder than it should be. Every
          listing calls itself the best, and few pages tell you what the
          manufacturer&apos;s own manual says or what real owners keep
          reporting.
        </p>
        <p>
          So I build each page from sources you can check: manufacturer
          manuals and AHAM certified ratings, lab measurements from independent
          testers such as RTINGS, and the patterns that show up across hundreds
          of owner reviews. Every product note says what is good, what is not,
          and who should skip it. The comparisons put two close choices side
          by side, so the decision is easier.
        </p>
        <p>
          I enjoy turning scattered information into something simple: a page
          that helps anyone understand what matters before they buy. Every
          guide, comparison, and product note on the site carries my byline,{" "}
          {siteAuthor.name}, and every page shows the date it was last updated.
          You can also find me on{" "}
          <a
            href="https://x.com/ZakariaaZouitni"
            rel="me noopener"
            target="_blank"
            className="font-medium text-signal-deep underline"
          >
            X (@ZakariaaZouitni)
          </a>
          .
        </p>

        <h2 className="font-heading pt-4 text-3xl tracking-tight">How the desk works</h2>
        <ul className="list-disc space-y-3 pl-5">
          <li>
            <strong>Numbers that can be checked come first.</strong> Certified
            ratings such as AHAM room sizes, manufacturer manuals, and
            independent lab measurements. Each page names where its figures
            come from.
          </li>
          <li>
            <strong>Owner experience, credited.</strong> When long-term owners
            report the same strength or problem, a page may summarize that
            pattern and say where it comes from. We do not invent reviewers,
            ratings, or quotes.
          </li>
          <li>
            <strong>We say what we have not done.</strong> If Guidevale has not
            tested a unit, the page says so in plain words. When we test
            something ourselves, the page will show our own photos and
            measurements.
          </li>
          <li>
            <strong>No typed prices.</strong> Amazon prices change daily, so
            every button opens today&apos;s price on Amazon.
          </li>
        </ul>
        <p>
          The longer version is{" "}
          <Link href="/method" className="font-medium text-signal-deep underline">
            How a product gets on the desk
          </Link>
          .
        </p>

        <h2 className="font-heading pt-4 text-3xl tracking-tight">How Guidevale makes money</h2>
        <p>
          As an Amazon Associate, Guidevale earns from qualifying purchases.
          The commission does not decide which product a page recommends, and
          plenty of pages tell you to skip something. The details are in the{" "}
          <Link href="/disclosure" className="font-medium text-signal-deep underline">
            affiliate disclosure
          </Link>
          .
        </p>

        <h2 className="font-heading pt-4 text-3xl tracking-tight">Corrections and contact</h2>
        <p>
          Specs change and listings get revised. If you spot a mistake, a
          spec that has changed, or a product we should look at, write to{" "}
          <a
            href="mailto:contact@guidevale.com"
            className="font-medium text-signal-deep underline"
          >
            contact@guidevale.com
          </a>
          {" "}or use the{" "}
          <Link href="/contact" className="font-medium text-signal-deep underline">
            contact form
          </Link>
          . When a page is corrected, its updated date changes with it.
        </p>
      </div>
    </div>
  );
}
