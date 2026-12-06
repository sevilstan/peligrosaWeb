export default function CTAButton({ href, children, large = false, characterId }: { href: string; children: React.ReactNode; large?: boolean; characterId?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" data-cta="telegram" data-character-id={characterId}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-brand font-semibold text-white shadow-[0_8px_40px_-8px_rgba(236,72,153,.75)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_60px_-6px_rgba(236,72,153,.95)] active:translate-y-0 active:scale-95 ${large ? "px-10 py-5 text-lg" : "px-7 py-3.5"}`}>
      {children}
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M21.5 3.2 2.8 10.4c-.8.3-.8 1.4 0 1.7l4.6 1.5 1.8 5.5c.2.7 1.1.9 1.6.4l2.6-2.4 4.7 3.5c.6.4 1.4.1 1.6-.6L22.9 4.4c.2-.8-.6-1.5-1.4-1.2zM9.6 13.5l8.2-5.1-6.4 6.3-.3 3.1-1.5-4.3z"/></svg>
    </a>
  );
}
