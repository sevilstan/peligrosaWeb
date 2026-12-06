import CursorGlow from "./CursorGlow";
import Footer from "./Footer";
import GradientBackground from "./GradientBackground";
import Navbar from "./Navbar";
import ScrollProgress from "./ScrollProgress";
import { BOT } from "@/lib/bot";
import { LOCALE_CONFIG, locales, messages, type Locale } from "@/lib/i18n";

/** `path` is the page path without the language prefix (e.g. "/blog/my-post"); it keeps the visitor on the same page when switching language. */
export default function SiteShell({ locale, path = "", children }: { locale: Locale; path?: string; children: React.ReactNode }) {
  const t = messages[locale];
  const base = `/${locale}`;
  const links = [
    { href: `${base}#home`, label: t.nav.home }, { href: `${base}/characters`, label: t.nav.characters },
    { href: `${base}#features`, label: t.nav.features }, { href: `${base}#pricing`, label: t.nav.pricing },
    { href: `${base}/blog`, label: t.nav.blog }, { href: `${base}#faq`, label: t.nav.faq },
  ];
  const items = locales.map((l) => ({ code: l, label: LOCALE_CONFIG[l].label, href: `/${l}${path}` }));
  return (
    <div className="relative overflow-x-clip">
      <GradientBackground />
      <CursorGlow />
      <ScrollProgress />
      <Navbar links={links} cta={t.nav.cta} menu={t.nav.menu} close={t.nav.close} bot={BOT} home={base} switcher={{ current: locale, items, label: t.nav.language }} />
      <main key={`${locale}${path}`} className="page-in relative">{children}</main>
      <Footer t={t.footer} links={links} langs={items} current={locale} langLabel={t.nav.language} />
    </div>
  );
}
