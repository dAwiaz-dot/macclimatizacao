import Image from "next/image";
import { clsx } from "clsx";

type Props = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  fit?: "cover" | "contain";
};

/** Imagem com espaço reservado (sem deslocamento de layout). */
export function SmartImage({
  src,
  alt,
  className,
  priority,
  sizes = "(max-width: 768px) 100vw, 50vw",
  fit = "cover",
}: Props) {
  return (
    <div className={clsx("relative overflow-hidden bg-ice-100", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={fit === "cover" ? "object-cover" : "object-contain"}
      />
    </div>
  );
}
