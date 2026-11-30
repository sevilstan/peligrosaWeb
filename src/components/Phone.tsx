export default function Phone({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="float mx-auto w-full max-w-sm rounded-[2.5rem] border border-violet/30 bg-panel p-3 shadow-[0_0_90px_-20px_rgba(168,85,247,.55)]">
      <div className="rounded-[2rem] bg-ink p-5">
        <div className="mb-5 flex items-center gap-3 border-b border-white/5 pb-4">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-brand font-display font-bold">P</span>
          <span className="font-semibold">{title}</span>
        </div>
        <div className="flex min-h-[270px] flex-col gap-3">{children}</div>
      </div>
    </div>
  );
}
