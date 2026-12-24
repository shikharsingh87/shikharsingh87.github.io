import Script from 'next/script';

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

/** Loads Google Tag Manager after hydration when NEXT_PUBLIC_GTM_ID is set, seeding platform/host context. */
export function GtmScript() {
  if (!GTM_ID) return null;
  return (
    <Script
      id="gtm-loader"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `(function(w,d,s,l,i){var h=w.location.hostname.toLowerCase();var p=h.endsWith('github.io')?'github_pages':(h==='shikhars.mooo.com'?'mooo_firebase':((h.endsWith('web.app')||h.endsWith('firebaseapp.com'))?'firebase_web_app':((h==='localhost'||h==='127.0.0.1')?'local':'other')));w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js',site_platform:p,site_host:h});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
      }}
    />
  );
}

export function GtmNoScript() {
  if (!GTM_ID) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
      />
    </noscript>
  );
}
