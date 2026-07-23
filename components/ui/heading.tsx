import { cn } from "@/lib/utils";

type HeadingLevel = "h1" | "h2" | "h3" | "h4";

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingLevel;
  size?: "h1" | "h2" | "h3" | "h4";
  accent?: boolean;
  light?: boolean;
}

const sizeClasses: Record<HeadingLevel, string> = {
  h1: "text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.08] tracking-[-0.03em]",
  h2: "text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.12] tracking-[-0.025em]",
  h3: "text-[clamp(1.375rem,2.5vw,1.875rem)] leading-[1.2] tracking-[-0.02em]",
  h4: "font-sans text-[clamp(1.125rem,1.5vw,1.375rem)] font-semibold leading-[1.3] tracking-[-0.01em]",
};

export function Heading({
  className,
  as: Tag = "h2",
  size,
  accent,
  light,
  children,
  ...props
}: HeadingProps) {
  const level = size || Tag;

  return (
    <Tag
      className={cn(
        "font-heading font-semibold",
        light ? "text-white" : "text-primary",
        sizeClasses[level],
        accent && "heading-accent",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
