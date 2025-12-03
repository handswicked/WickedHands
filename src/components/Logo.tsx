import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/#home" className={cn("relative block w-40 h-10", className)}>
      <Image
        src="https://res.cloudinary.com/dgllf39gx/image/upload/v1764797130/attachment_140056503_imgupscaler.ai_General_4K_druhba.png"
        alt="Wicked Hands Logo"
        fill
        className="object-contain"
        priority
      />
    </Link>
  );
}
