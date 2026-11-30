import Link from "next/link";
import { siteAuthor } from "@/lib/site";

/**
 * "By Zakaria Z." line under an article title, linking to the About page,
 * with the affiliate note readers should see before the first Amazon link.
 */
export function Byline({ className = "" }: { className?: string }) {
  return (
    <div className={`text-sm text-muted-foreground ${className}`}>
      <p>
        By{" "}
        <Link href={siteAuthor.path} rel="author" className="font-medium text-foreground hover:underline">
          {siteAuthor.name}
        </Link>
      </p>
      <p className="mt-1 text-xs leading-5">
        Guidevale earns a commission if you buy through links on this page.{" "}
        <Link href="/disclosure" className="underline underline-offset-2 hover:text-foreground">
          How that works
        </Link>
      </p>
    </div>
  );
}
