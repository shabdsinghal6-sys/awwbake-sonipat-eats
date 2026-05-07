import { ReactNode } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { cn } from "@/lib/utils";

type Animation = "fade-in" | "fade-in-left" | "fade-in-right" | "scale-in";

interface RevealProps {
  children: ReactNode;
  animation?: Animation;
  delay?: number;
  className?: string;
}

export const Reveal = ({
  children,
  animation = "fade-in",
  delay = 0,
  className,
}: RevealProps) => {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn(
        "opacity-0",
        visible && `animate-${animation}`,
        className
      )}
      style={{ animationDelay: visible ? `${delay}ms` : undefined }}
    >
      {children}
    </div>
  );
};