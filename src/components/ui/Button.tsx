import { cn } from "@/lib/utils";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "solid" | "outline" | "ghost";

const styles: Record<Variant, string> = {
  solid:
    "bg-moss text-offwhite hover:bg-fern focus-visible:bg-fern border border-transparent",
  outline:
    "border border-current text-current hover:bg-charcoal/5",
  ghost: "text-current underline-offset-4 hover:underline",
};

const base =
  "label inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-8 py-3 transition-colors duration-300";

type ButtonAsButton = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: undefined;
  variant?: Variant;
  children: ReactNode;
};

type ButtonAsLink = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: Variant;
  children: ReactNode;
};

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant = "solid", className, children, ...rest } = props;
  const cls = cn(base, styles[variant], className);
  if ("href" in props && props.href) {
    return (
      <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} href={props.href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} className={cls}>
      {children}
    </button>
  );
}
