import Link from "next/link";
import { siteAuthor } from "@/lib/site";

/** "By Zakaria Z." line under an article title, linking to the About page. */
export function Byline({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm text-muted-foreground ${className}`}>
      By{" "}
      <Link href={siteAuthor.path} rel="author" className="font-medium text-foreground hover:underline">
        {siteAuthor.name}
      </Link>
    </p>
  );
}
