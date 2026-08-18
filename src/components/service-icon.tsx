import {
  BookOpenCheck,
  Building2,
  FileStack,
  LandmarkIcon,
  LineChart,
  ReceiptText,
  Scale,
  ShieldCheck,
  Stamp,
  type LucideIcon,
} from "lucide-react";
import type { Service } from "@/lib/site-config";

const iconMap: Record<Service["icon"], LucideIcon> = {
  "receipt-text": ReceiptText,
  landmark: LandmarkIcon,
  "building-2": Building2,
  "shield-check": ShieldCheck,
  "book-open-check": BookOpenCheck,
  "file-stack": FileStack,
  scale: Scale,
  stamp: Stamp,
  "line-chart": LineChart,
};

export function ServiceIcon({
  icon,
  className,
}: {
  icon: Service["icon"];
  className?: string;
}) {
  const Icon = iconMap[icon];
  return <Icon className={className} strokeWidth={1.5} />;
}
