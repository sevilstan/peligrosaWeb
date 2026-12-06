import Image from "next/image";

export default function Avatar({ name, image, className = "h-12 w-12" }: { name: string; image: string | null; className?: string }) {
  return (
    <span className={`relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-brand font-display font-bold ${className}`}>
      {image ? <Image src={image} alt="" fill sizes="64px" className="object-cover" /> : name[0]}
    </span>
  );
}
