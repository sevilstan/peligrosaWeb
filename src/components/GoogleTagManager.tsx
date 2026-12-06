import Script from "next/script";
import { GTM_ID } from "@/lib/analytics";

/**
 * Consent Mode v2 defaults. Must run before GTM: everything is denied until the visitor accepts.
 * A previously granted choice is restored before GTM loads.
 */
export function ConsentDefaults() {
  if (!GTM_ID) return null;
  const code = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});try{if(localStorage.getItem('peligrosa_consent')==='granted'){gtag('consent','update',{analytics_storage:'granted'});}}catch(e){}`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}

/** The single GTM loader (official snippet). No separate GA4 / gtag.js installation exists on the site. */
export default function GoogleTagManager() {
  if (!GTM_ID) return null;
  return (
    <Script id="gtm" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
    </Script>
  );
}
