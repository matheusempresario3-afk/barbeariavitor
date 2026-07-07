import type { ReactNode } from "react";
import { getWhatsAppHref } from "@/lib/siteConfig";

type WhatsAppLinkProps = {
  children: ReactNode;
  className?: string;
  message?: string;
  ariaLabel?: string;
};

export function WhatsAppLink({
  children,
  className,
  message,
  ariaLabel
}: WhatsAppLinkProps) {
  return (
    <a
      aria-label={ariaLabel}
      className={className}
      href={getWhatsAppHref(message)}
      rel="noreferrer"
      target="_blank"
    >
      {children}
    </a>
  );
}
