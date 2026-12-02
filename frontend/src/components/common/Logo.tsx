import Link from "next/link";
import { cn } from "@/lib/utils";
import { GraduationCapIcon } from "lucide-react";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  href?: string;
}

export function Logo({ className, size = "md", href = "/" }: LogoProps) {
  const sizes = {
    sm: "text-base font-bold",
    md: "text-lg font-bold",
    lg: "text-2xl font-bold",
  };

  return (
    <Link
      href={href}
      className={cn("flex items-center gap-2.5 tracking-tight group", className)}
    >
      <div className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-xs">
        <GraduationCapIcon className="size-4 text-white" />
      </div>
      <span className={cn(sizes[size], "text-foreground tracking-tight")}>
        Intern<span className="text-orange-500">AI</span>
      </span>
    </Link>
  );
}
