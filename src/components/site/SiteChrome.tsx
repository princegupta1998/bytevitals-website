import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import ChatLauncher from "@/components/chat/ChatLauncher";
import JsonLd from "@/components/JsonLd";
import { orgSchema, websiteSchema } from "@/lib/seo";
import { leadChannels } from "@/lib/site";
import "@/app/globals.css";

// Runs before paint: marks JS as available, skips the intro if already seen,
// and reveals content if the app bundle fails to load for any reason.
const boot = `(function(){var d=document.documentElement;d.classList.add('js');try{var r=new URLSearchParams(location.search).get('ref');if(r){r=r.trim().toLowerCase();if(${JSON.stringify(leadChannels)}.includes(r))sessionStorage.setItem('bv_ref',r);else sessionStorage.removeItem('bv_ref')}}catch(e){}try{if(sessionStorage.getItem('bvIntro')==='1')d.classList.add('intro-seen')}catch(e){}if(window.matchMedia&&(matchMedia('(prefers-reduced-motion: reduce)').matches||matchMedia('(max-width: 720px)').matches))d.classList.add('no-intro');setTimeout(function(){if(!window.__bvReady){d.classList.remove('js');d.classList.add('no-intro')}},5000)})();`;

/** Website chrome shared by every public page (and the global 404). */
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: boot }} />
      <noscript><style>{`.intro{display:none}`}</style></noscript>
      <JsonLd data={[orgSchema(), websiteSchema()]} />
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">{children}</main>
      <Footer />
      <ChatLauncher />
      <Motion />
      <Analytics />
      <SpeedInsights />
    </>
  );
}
