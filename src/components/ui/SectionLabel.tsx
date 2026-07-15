import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: string;
  className?: string;
}

/** Small uppercase kicker with a leading rule — used above every section title. */
export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <p className={cn("label flex items-center gap-4 opacity-70", className)}>
      <span aria-hidden="true" className="inline-block h-px w-10 bg-current" />
      {children}
    </p>
  );
}
