import { notFound } from "next/navigation";
import CharacterShowcase from "@/components/CharacterShowcase";
import ChatPreview from "@/components/ChatPreview";
import FAQAccordion from "@/components/FAQAccordion";
import FeatureGrid from "@/components/FeatureGrid";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import GradientBackground from "@/components/GradientBackground";
import HeroCarousel from "@/components/HeroCarousel";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import WhyPeligrosa from "@/components/WhyPeligrosa";
import { getCharacters } from "@/lib/characters";
import { isLocale, messages } from "@/lib/i18n";

const BOT = process.env.NEXT_PUBLIC_BOT_URL || "https://t.me/";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = messages[locale];
  const other = locale === "en" ? "tr" : "en";
  const chars = getCharacters();
  const links = [
    { href: "#home", label: t.nav.home }, { href: "#characters", label: t.nav.characters },
    { href: "#features", label: t.nav.features }, { href: "#faq", label: t.nav.faq },
  ];
  return (
    <div className="relative overflow-x-clip">
      <GradientBackground />
      <Navbar links={links} cta={t.nav.cta} menu={t.nav.menu} close={t.nav.close} other={other} bot={BOT} />
      <main className="relative">
        <HeroCarousel slides={t.slides} chat={t.chat} groupTitle={t.groupTitle} group={t.group} chars={chars} cta={t.hero.cta} note={t.hero.note} bot={BOT} soon={t.characters.photoSoon} />
        <CharacterShowcase t={t.characters} chars={chars} locale={locale} bot={BOT} />
        <ChatPreview t={t.preview} name={chars[0].name} image={chars[0].image} />
        <FeatureGrid t={t.features} />
        <HowItWorks t={t.steps} />
        <WhyPeligrosa t={t.why} />
        <FAQAccordion title={t.faq.title} items={t.faq.items} />
        <FinalCTA t={t.cta} names={chars.map((c) => c.name)} bot={BOT} />
      </main>
      <Footer t={t.footer} links={links} other={other} otherLabel={locale === "en" ? "Türkçe" : "English"} />
    </div>
  );
}
