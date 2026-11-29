import { ChevronDownIcon } from "lucide-react";
import type { Faq } from "@/data/types";

/**
 * FAQ list built on native <details>/<summary>.
 *
 * Every answer is rendered into the server HTML, so search engines can read it
 * even while it is collapsed. (The previous Base UI accordion unmounted closed
 * panels, which left only the questions in the page source.) Native details
 * also open and close without any client JavaScript.
 */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div data-slot="faq-list" className="flex w-full flex-col border-t border-border">
      {faqs.map((faq) => (
        <details key={faq.q} className="group not-last:border-b">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-lg py-4 text-left text-base font-medium outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
            <span>{faq.q}</span>
            <ChevronDownIcon
              aria-hidden="true"
              className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="pb-4 text-sm [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground">
            <p className="max-w-2xl text-base leading-7 text-muted-foreground">
              {faq.a}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
