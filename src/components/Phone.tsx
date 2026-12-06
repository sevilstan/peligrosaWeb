import Avatar from "./Avatar";

export default function Phone({ name, image, online, children }: { name: string; image: string | null; online: string; children: React.ReactNode }) {
  return (
    <div className="float mx-auto w-full max-w-sm rounded-[2.5rem] border border-violet/30 bg-panel p-3 shadow-[0_0_90px_-20px_rgba(168,85,247,.55)]">
      <div className="rounded-[2rem] bg-ink p-5">
        <div className="mb-5 flex items-center gap-3 border-b border-white/5 pb-4">
          <Avatar name={name} image={image} className="h-10 w-10" />
          <div className="leading-tight">
            <p className="font-semibold">{name}</p>
            <p className="flex items-center gap-1.5 text-xs text-emerald-400"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />{online}</p>
          </div>
        </div>
        <div className="flex min-h-[270px] flex-col gap-3">{children}</div>
      </div>
    </div>
  );
}
