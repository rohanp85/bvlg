/** Olive check-in-circle used in hero check rows and checklists (Figma "check" icon). */
export function CheckIcon({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 18 18" aria-hidden="true" focusable="false">
      <circle cx="9" cy="9" r="9" fill="var(--c-olive)" />
      <path d="M5.2 9.3l2.5 2.4 5-5.1" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
