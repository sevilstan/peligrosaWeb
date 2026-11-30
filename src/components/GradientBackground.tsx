export default function GradientBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
      <div className="drift absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-violet/25 blur-[140px]" />
      <div className="drift absolute right-[-220px] top-[900px] h-[460px] w-[460px] rounded-full bg-pink/15 blur-[130px]" style={{ animationDelay: "-6s" }} />
      <div className="drift absolute left-[-220px] top-[2100px] h-[480px] w-[480px] rounded-full bg-violet/20 blur-[140px]" style={{ animationDelay: "-12s" }} />
      <div className="drift absolute bottom-0 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-pink/15 blur-[150px]" style={{ animationDelay: "-3s" }} />
    </div>
  );
}
