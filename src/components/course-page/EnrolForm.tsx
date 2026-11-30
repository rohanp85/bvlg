
import { Button } from "@/components/ui/Button";

/**
 * Enrol / Order CTA.
 * Posts the course slug to /api/checkout.
 */
export function EnrolForm({
  slug,
  label,
  className,
}: {
  slug: string;
  label: string;
  className?: string;
}) {
  return (
    <form
      action="/api/checkout"
      method="post"
      className={className}
    >
      <input
        type="hidden"
        name="slug"
        value={slug}
      />

      <Button type="submit" style={{ width: "100%" }}>
        {label}
      </Button>
    </form>
  );
}
