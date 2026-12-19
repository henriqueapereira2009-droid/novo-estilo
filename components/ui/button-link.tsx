import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium uppercase tracking-[0.18em] transition-all duration-300 ease-out";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-white shadow-[0_12px_40px_-14px_rgba(44,91,255,0.7)] hover:bg-accent-strong hover:shadow-[0_16px_46px_-12px_rgba(44,91,255,0.85)]",
  outline:
    "border border-white/20 text-white hover:border-white/60 hover:bg-white/[0.04]",
  ghost: "text-white/75 hover:text-white",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-5 text-[11px]",
  md: "h-12 px-6 text-[11px] sm:text-xs",
  lg: "h-14 px-8 text-xs",
};

type ButtonStyleOptions = {
  variant?: Variant;
  size?: Size;
  className?: string;
};

/** Gera as classes de um botão — útil quando o elemento não é um link. */
export function buttonClasses({
  variant = "primary",
  size = "md",
  className = "",
}: ButtonStyleOptions = {}): string {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`.trim();
}

type ButtonLinkProps = ButtonStyleOptions & {
  href: string;
  children: ReactNode;
  "aria-label"?: string;
  onClick?: () => void;
};

function isExternal(href: string): boolean {
  return /^(https?:|mailto:|tel:)/.test(href);
}

/** Link com aparência de botão. Abre links externos em nova aba com segurança. */
export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  onClick,
  ...rest
}: ButtonLinkProps) {
  const external = isExternal(href);

  return (
    <a
      href={href}
      className={buttonClasses({ variant, size, className })}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
