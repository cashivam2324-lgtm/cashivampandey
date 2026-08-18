import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { TeamMember } from "@/lib/site-config";

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-border bg-card p-7 text-center transition-colors hover:border-copper/50">
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label={`Enlarge photo of ${member.name}`}
            className="cursor-zoom-in rounded-full transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <Avatar className="h-20 w-20 border border-border">
              <AvatarImage
                src={member.photo}
                alt={member.name}
                className="object-cover"
              />
              <AvatarFallback className="bg-ink font-heading text-base font-medium text-ink-foreground">
                {member.initials}
              </AvatarFallback>
            </Avatar>
          </button>
        </DialogTrigger>
        <DialogContent
          showCloseButton
          className="max-w-xs gap-3 p-3 sm:max-w-sm"
        >
          <DialogTitle className="sr-only">{member.name}</DialogTitle>
          <div className="overflow-hidden rounded-lg bg-secondary">
            <Image
              src={member.photo}
              alt={member.name}
              width={640}
              height={640}
              className="h-auto w-full object-cover"
            />
          </div>
          <div className="text-center">
            <p className="font-heading text-base font-medium tracking-tight">
              {member.name}
            </p>
            <p className="mt-0.5 font-mono text-xs tracking-wider text-copper uppercase">
              {member.role}
            </p>
          </div>
        </DialogContent>
      </Dialog>
      <h3 className="mt-4 font-heading text-base font-medium tracking-tight">
        {member.name}
      </h3>
      <p className="mt-1 font-mono text-xs tracking-wider text-copper uppercase">
        {member.role}
      </p>
    </div>
  );
}
