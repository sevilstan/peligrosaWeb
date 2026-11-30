import Image from "next/image";

export default function Portrait({ name, image, sizes, soon, priority }: { name: string; image: string | null; sizes: string; soon?: string; priority?: boolean }) {
  if (image) return <Image src={image} alt={name} fill sizes={sizes} priority={priority} className="object-cover transition-transform duration-700 group-hover:scale-105" />;
  return (
    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_20%,#A855F7_0%,#3b1a5e_45%,#150E20_100%)]">
      <span className="font-display text-8xl font-extrabold text-white/25">{name[0]}</span>
      {soon && <span className="absolute bottom-28 text-xs text-white/40">{soon}</span>}
    </div>
  );
}
