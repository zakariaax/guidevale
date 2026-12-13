import { Button } from "@/components/ui/button";
import { amazonProductUrl } from "@/lib/site";

export function AmazonButton({
  query,
  asin,
  product,
  label = "See today's price on Amazon",
  placement = "button",
}: {
  query: string;
  asin?: string;
  /** Product name, sent with the click event in Google Analytics. */
  product?: string;
  label?: string;
  /** Where on the page the button sits, sent with the click event in Google Analytics. */
  placement?: string;
}) {
  const { href } = amazonProductUrl({ searchQuery: query, asin });
  return (
    <div className="flex flex-col items-start gap-2">
      <Button
        nativeButton={false}
        render={
          <a
            href={href}
            data-product={product}
            data-placement={placement}
            rel="sponsored noopener noreferrer"
            target="_blank"
          />
        }
        className="h-12 rounded-full px-5 text-base font-semibold"
      >
        {label}
        <span aria-hidden="true">↗</span>
      </Button>
      <p className="text-xs leading-5 text-muted-foreground">
        Paid link. Opens Amazon in a new tab. The price there is the one that
        counts.
      </p>
    </div>
  );
}
