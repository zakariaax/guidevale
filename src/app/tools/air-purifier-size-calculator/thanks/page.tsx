import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Suggestion sent",
  robots: { index: false, follow: true },
};

export default function CalculatorThanksPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <p className="text-xs font-semibold tracking-[0.18em] text-signal">THANK YOU</p>
      <h1 className="font-heading mt-3 text-4xl tracking-tight sm:text-5xl">Your suggestion is on its way</h1>
      <p className="mt-4 text-[1.05rem] leading-8 text-muted-foreground">
        It has reached the Guidevale inbox, and it will help decide what we add to the calculator next. If you left your
        email, a reply will come there.
      </p>
      <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
        <Link href="/tools/air-purifier-size-calculator" className="font-medium text-signal-deep underline">
          Back to the calculator
        </Link>
        <Link href="/guides/how-to-choose-an-air-purifier" className="font-medium text-signal-deep underline">
          How to choose an air purifier
        </Link>
      </p>
    </div>
  );
}
