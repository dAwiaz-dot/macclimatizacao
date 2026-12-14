import { clsx } from "clsx";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  as: Tag = "h2",
  className,
}: Props) {
  return (
    <div
      className={clsx(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <p className={clsx("eyebrow mb-3", light && "!text-frost-300")}>
          <span aria-hidden="true" className={clsx("h-px w-6", light ? "bg-frost-300" : "bg-mac-sky-500")} />
          {eyebrow}
        </p>
      )}
      <Tag
        className={clsx(
          "text-3xl font-extrabold leading-[1.1] sm:text-4xl",
          light ? "text-white" : "text-mac-navy-800"
        )}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={clsx(
            "mt-4 text-base leading-relaxed sm:text-lg",
            light ? "text-mac-navy-100" : "text-slate-600"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
