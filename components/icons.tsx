type IconProps = {
  className?: string;
};

/** Glifo do Instagram em traço, alinhado ao estilo dos ícones do Lucide. */
export function InstagramIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Glifo do WhatsApp em traço, alinhado ao estilo dos ícones do Lucide. */
export function WhatsAppIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.45L3.5 20.5l1.45-4.3A8.5 8.5 0 1 1 20.5 11.6Z" />
      <path d="M9.2 8.3c.2-.45.4-.46.62-.47h.52c.17 0 .4-.06.62.47.22.53.72 1.8.78 1.93.06.13.1.28.02.45-.08.17-.12.28-.24.43-.12.15-.26.34-.37.45-.13.13-.26.27-.11.52.15.26.66 1.08 1.42 1.76.97.87 1.79 1.14 2.04 1.27.26.13.4.11.55-.06.15-.17.63-.73.8-.98.17-.26.34-.21.57-.13.23.09 1.47.7 1.72.83.26.13.43.19.49.3.06.1.06.62-.15 1.22-.2.6-1.2 1.15-1.67 1.18-.47.03-.9.2-3.02-.63-2.55-1-4.16-3.6-4.28-3.77-.13-.17-1.02-1.36-1.02-2.6 0-1.23.65-1.84.88-2.09.23-.25.5-.31.67-.31h.48" />
    </svg>
  );
}
