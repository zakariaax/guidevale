import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Message sent",
  robots: { index: false, follow: true },
};

export default function ContactThanksPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <p className="text-xs font-semibold tracking-[0.18em] text-signal">CONTACT</p>
      <h1 className="font-heading mt-3 text-4xl tracking-tight sm:text-5xl">Thanks, your message is on its way</h1>
      <p className="mt-4 text-[1.05rem] leading-8 text-muted-foreground">
        It has been delivered to the Guidevale inbox. If you asked a question, a
        reply will come to the email address you entered.
      </p>
      <p className="mt-8">
        <Link href="/" className="font-medium text-signal-deep underline">
          Back to the desk
        </Link>
      </p>
    </div>
  );
}
