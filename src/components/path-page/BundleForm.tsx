import { Button, type ButtonVariant } from "@/components/ui/Button";

/** "Get the full path" → website /api/checkout (path bundle). Works without JavaScript. */
export function BundleForm({
  path,
  label,
  variant = "primary",
  className,
  full,
}: {
  path: string;
  label: string;
  variant?: ButtonVariant;
  className?: string;
  full?: boolean;
}) {
  return (
    <form action="/api/checkout" method="post" className={className}>
      <input type="hidden" name="path" value={path} />
      <Button type="submit" variant={variant} style={full ? { width: "100%" } : undefined}>
        {label}
      </Button>
    </form>
  );
}
