import Image from "next/image";
import Link from "next/link";
import { clsx } from "clsx";

const defaultSrc = "/images/logo/mac-climatizacao-logo-full.png";

export function Logo({ src, alt, className }: { src?: string; alt?: string; className?: string }) {
  return (
    <Link
      href="/"
      className="flex shrink-0 items-center"
      aria-label="Mac Climatização — página inicial"
    >
      <Image
        src={src || defaultSrc}
        alt={alt || "Mac Climatização"}
        width={260}
        height={100}
        priority
        className={clsx("h-12 w-auto sm:h-14", className)}
      />
    </Link>
  );
}
