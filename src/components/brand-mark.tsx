import Image from "next/image";
import { cn } from "@/lib/utils";
import { firm } from "@/lib/site-config";

/**
 * The firm's actual monogram (cropped from the full logo lockup). Used
 * anywhere the generic "SP" badge previously stood in — navbar, footer.
 */
export function BrandMark({
  className,
  variant = "plain",
}: {
  className?: string;
  variant?: "plain" | "chip";
}) {
  const image = (
    <Image
      src="/brand/monogram.png"
      alt={`${firm.name} monogram`}
      width={600}
      height={500}
      className="h-full w-auto object-contain"
      priority
    />
  );

  if (variant === "chip") {
    return (
      <span
        className={cn(
          "flex items-center justify-center rounded-full bg-white p-1.5 shadow-sm",
          className
        )}
      >
        {image}
      </span>
    );
  }

  return <span className={cn("flex items-center", className)}>{image}</span>;
}
