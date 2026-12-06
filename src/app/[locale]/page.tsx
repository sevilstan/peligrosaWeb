import { notFound } from "next/navigation";
import CharacterShowcase from "@/components/CharacterShowcase";
import ChatPreview from "@/components/ChatPreview";
import FAQAccordion from "@/components/FAQAccordion";
import FeatureGrid from "@/components/FeatureGrid";
import FinalCTA from "@/components/FinalCTA";
import HeroCarousel from "@/components/HeroCarousel";
import HowItWorks from "@/components/HowItWorks";
import PricingSection from "@/components/PricingSection";
import UncensoredSection from "@/components/UncensoredSection";
import SiteShell from "@/components/SiteShell";
import WhyPeligrosa from "@/components/WhyPeligrosa";
import { BOT } from "@/lib/bot";
import { getCharacters } from "@/lib/characters";
import { isLocale, messages } from "@/lib/i18n";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = messages[locale];
  const chars = getCharacters();
  return (
    <SiteShell locale={locale}>
      <HeroCarousel slides={t.slides} chat={t.chat} notifs={t.notifs} online={t.preview.online} badge={t.hero.badge} chips={t.hero.chips} chars={chars} cta={t.hero.cta} note={t.hero.note} bot={BOT} labels={{ pause: t.hero.pause, play: t.hero.play }} soon={t.characters.photoSoon} />
      <CharacterShowcase t={t.characters} chars={chars} locale={locale} bot={BOT} />
      <ChatPreview t={t.preview} name={chars[0].name} image={chars[0].image} />
      <UncensoredSection t={t.uncensored} bot={BOT} />
      <FeatureGrid t={t.features} />
      <HowItWorks t={t.steps} />
      <WhyPeligrosa t={t.why} />
      <PricingSection t={t.pricing} locale={locale} bot={BOT} />
      <FAQAccordion title={t.faq.title} items={t.faq.items} />
      <FinalCTA t={t.cta} names={chars.map((c) => c.name)} bot={BOT} />
    </SiteShell>
  );
}
