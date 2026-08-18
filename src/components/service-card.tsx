import { ArrowUpRight, Check } from "lucide-react";
import { ServiceIcon } from "@/components/service-icon";
import type { Service } from "@/lib/site-config";

export function ServiceCard({
  service,
  detailed = false,
}: {
  service: Service;
  detailed?: boolean;
}) {
  return (
    <div className="group relative flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-colors hover:border-copper/50">
      <div className="flex items-start justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-ink">
          <ServiceIcon icon={service.icon} className="h-5 w-5" />
        </span>
        <ArrowUpRight className="h-4 w-4 text-muted-foreground/50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-copper" />
      </div>
      <h3 className="mt-5 font-heading text-lg font-medium tracking-tight">
        {service.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {service.summary}
      </p>
      {detailed ? (
        <ul className="mt-5 space-y-2 border-t border-border pt-5">
          {service.points.map((point) => (
            <li key={point} className="flex items-start gap-2 text-sm text-foreground/80">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" />
              {point}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
