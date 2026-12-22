import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The site's one button shape. External and mail links use a plain anchor. */
export default function CapsuleLink({ href, solid = false, small = false, dir, children }: {
  href: string;
  solid?: boolean;
  small?: boolean;
  /** Direction of the page transition. */
  dir?: "up" | "down" | "left" | "right";
  children: ReactNode;
}) {
  const className = cn("capsule", solid && "capsule-solid", small && "capsule-small");
  if (href.startsWith("/")) return <Link href={href} data-transition-dir={dir} className={className}>{children}</Link>;
  const external = href.startsWith("http");
  return <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className={className}>{children}</a>;
}
