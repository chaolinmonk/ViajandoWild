import Reveal from "./Reveal";

interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className = "",
}: Props) {
  const center = align === "center";
  const light = tone === "light";

  return (
    <Reveal className={`${center ? "text-center" : ""} ${className}`}>
      {eyebrow && (
        <p className={`eyebrow ${center ? "justify-center" : ""} ${light ? "text-olive-400" : "text-olive-600"}`}>
          <span className={`h-px w-8 ${light ? "bg-olive-400/70" : "bg-olive-600/60"}`} />
          {eyebrow}
        </p>
      )}
      <h2
        className={`display-title mt-4 text-3xl sm:text-4xl lg:text-[2.9rem] ${
          light ? "text-white" : "text-forest-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${
            center ? "mx-auto" : ""
          } ${light ? "text-sand-200/85" : "text-ink-soft"}`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
