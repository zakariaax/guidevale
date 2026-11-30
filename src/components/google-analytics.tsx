import Script from "next/script";

const MEASUREMENT_ID = "G-H0LZGJ9W17";

export function GoogleAnalytics() {
  if (!/^G-[A-Z0-9]+$/.test(MEASUREMENT_ID)) return null;

  return (
    <>
      {/* afterInteractive would also emit a high-priority preload that competes with the page's own image. */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`}
        strategy="lazyOnload"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${MEASUREMENT_ID}');
          document.addEventListener('click', function (e) {
            var t = e.target;
            var a = t && t.closest ? t.closest('a[href*="amazon.com"]') : null;
            if (!a) return;
            gtag('event', 'amazon_click', {
              product_name: a.getAttribute('data-product') || '',
              placement: a.getAttribute('data-placement') || 'text',
              link_url: a.href,
              transport_type: 'beacon'
            });
          }, true);
        `}
      </Script>
    </>
  );
}
