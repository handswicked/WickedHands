import { cn } from "@/lib/utils";
import Link from "next/link";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/#home" className={cn("text-2xl font-bold tracking-tighter text-primary", className)}>
      Wicked Hands
    </Link>
  );
}
