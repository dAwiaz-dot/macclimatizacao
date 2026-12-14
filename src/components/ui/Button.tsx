import { clsx } from "clsx";
import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mac-sky-500 active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none";

const variants = {
  primary: "bg-mac-sky-500 text-white shadow-sm hover:bg-mac-sky-600",
  whatsapp: "bg-whatsapp-600 text-white shadow-sm hover:bg-whatsapp-700",
  secondary:
    "bg-white text-mac-navy-800 border border-ice-200 hover:border-mac-sky-300 hover:text-mac-sky-600",
  outlineLight: "border border-white/25 text-white hover:bg-white/10",
  navy: "bg-mac-navy-800 text-white hover:bg-mac-navy-700",
  ghost: "text-mac-sky-600 hover:bg-mac-sky-50",
};

const sizes = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-5 text-[15px]",
  lg: "h-14 px-7 text-base",
};

type CommonProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
};

type LinkButtonProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

type NativeButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export function buttonClasses(
  variant: keyof typeof variants = "primary",
  size: keyof typeof sizes = "md",
  className?: string
) {
  return clsx(baseStyles, variants[variant], sizes[size], className);
}

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const { variant = "primary", size = "md", className, ...rest } = props;
  const classes = buttonClasses(variant, size, className);

  if ("href" in props && props.href) {
    const { href, external, children, ...anchorRest } =
      rest as AnchorHTMLAttributes<HTMLAnchorElement> & { external?: boolean };

    const url = href as string;
    if (external || url.startsWith("http") || url.startsWith("tel:")) {
      return (
        <a
          href={url}
          {...(external || url.startsWith("http")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          className={classes}
          {...anchorRest}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href as string} className={classes} {...anchorRest}>
        {children}
      </Link>
    );
  }

  return <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} />;
}
