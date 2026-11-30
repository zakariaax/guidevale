import type { Metadata } from "next";
import Link from "next/link";
import { siteOrigin } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Guidevale",
  description:
    "Spotted a mistake, a spec that has changed, or a product Guidevale should look at? Send a message.",
  alternates: siteOrigin() ? { canonical: "/contact" } : undefined,
};

// Public Web3Forms access key. Web3Forms documents it as safe to publish in page code.
const WEB3FORMS_ACCESS_KEY = "77475ae0-9d76-4f3c-a491-1a000d55bb09";

const field =
  "mt-2 block w-full rounded-xl border border-border bg-background px-4 py-3 text-base outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

export default function ContactPage() {
  const origin = siteOrigin() || "https://guidevale.com";
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <p className="text-xs font-semibold tracking-[0.18em] text-signal">CONTACT</p>
      <h1 className="font-heading mt-3 text-4xl tracking-tight sm:text-5xl">Write to Guidevale</h1>
      <p className="mt-4 text-[1.05rem] leading-8 text-muted-foreground">
        Spotted a mistake, a spec that has changed, or a product we should look
        at? Send a note. Every message is read by a person, and corrections show
        up on the page with a new updated date.
      </p>

      <form action="https://api.web3forms.com/submit" method="POST" className="mt-8 space-y-5">
        <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
        <input type="hidden" name="subject" value="New message from guidevale.com" />
        <input type="hidden" name="from_name" value="Guidevale contact form" />
        <input type="hidden" name="redirect" value={`${origin}/contact/thanks`} />
        {/* Spam trap: hidden from people, bots tend to tick it. */}
        <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

        <label className="block">
          <span className="text-sm font-medium">Your name</span>
          <input type="text" name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Your email</span>
          <input type="email" name="email" required autoComplete="email" className={field} />
          <span className="mt-1 block text-xs text-muted-foreground">Only used to reply to you.</span>
        </label>
        <label className="block">
          <span className="text-sm font-medium">Message</span>
          <textarea name="message" required rows={6} className={field} />
        </label>
        <button
          type="submit"
          className="rounded-full bg-signal-deep px-6 py-3 font-medium text-white hover:opacity-90"
        >
          Send message
        </button>
      </form>

      <p className="mt-8 text-sm leading-6 text-muted-foreground">
        Messages are delivered by Web3Forms. Guidevale uses your email address only
        to reply. Prefer email? Write to{" "}
        <a href="mailto:contact@guidevale.com" className="underline">
          contact@guidevale.com
        </a>
        . See also the <Link href="/privacy" className="underline">privacy note</Link>.
      </p>
    </div>
  );
}
