/**
 * A collapsed "suggest something" box built on native <details>, so it needs
 * no client JavaScript. The form posts to Web3Forms, which delivers it to the
 * Guidevale inbox, the same way as the contact page.
 */
const WEB3FORMS_ACCESS_KEY = "77475ae0-9d76-4f3c-a491-1a000d55bb09";

const field =
  "mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-base outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

export function SuggestionForm({
  origin,
  subject,
  redirectPath,
  title = "Missing something? Tell us",
  intro,
}: {
  origin: string;
  subject: string;
  redirectPath: string;
  title?: string;
  intro: string;
}) {
  return (
    <details className="group mt-6 rounded-3xl border border-dashed border-border bg-card/60 p-5 open:border-solid open:bg-card sm:p-6">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block">{title}</span>
          <span className="mt-0.5 block text-sm font-normal text-muted-foreground">
            Suggest a feature or a room type. We read every message.
          </span>
        </span>
        <span className="shrink-0 rounded-full border border-border px-3 py-1.5 text-sm group-open:hidden">
          Suggest
        </span>
      </summary>

      <form action="https://api.web3forms.com/submit" method="POST" className="mt-5 space-y-4">
        <p className="text-sm leading-6 text-muted-foreground">{intro}</p>
        <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
        <input type="hidden" name="subject" value={subject} />
        <input type="hidden" name="from_name" value="Guidevale suggestion box" />
        <input type="hidden" name="redirect" value={`${origin}${redirectPath}`} />
        {/* Spam trap: hidden from people, bots tend to tick it. */}
        <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

        <label className="block">
          <span className="text-sm font-medium">What would you like it to do?</span>
          <textarea
            name="message"
            required
            rows={4}
            maxLength={2000}
            placeholder="For example: add an L-shaped room, show running costs, include more purifiers…"
            className={field}
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium">
              Name <span className="font-normal text-muted-foreground">(optional)</span>
            </span>
            <input type="text" name="name" autoComplete="name" className={field} />
          </label>
          <label className="block">
            <span className="text-sm font-medium">
              Email <span className="font-normal text-muted-foreground">(optional)</span>
            </span>
            <input type="email" name="email" autoComplete="email" className={field} />
          </label>
        </div>
        <p className="text-xs leading-5 text-muted-foreground">
          Leave your email only if you would like a reply. We never add it to a list.
        </p>
        <button type="submit" className="rounded-full bg-signal-deep px-5 py-2.5 font-medium text-white hover:opacity-90">
          Send suggestion
        </button>
      </form>
    </details>
  );
}
