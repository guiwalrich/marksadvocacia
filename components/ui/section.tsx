import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  size?: "default" | "sm";
}

export function Section({
  className,
  as: Component = "section",
  size = "default",
  children,
  ...props
}: SectionProps) {
  return (
    <Component
      className={cn(size === "default" ? "section" : "section-sm", className)}
      {...props}
    >
      {children}
    </Component>
  );
}

