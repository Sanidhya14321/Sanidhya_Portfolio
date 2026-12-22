"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });

function DelhiClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(clock.format(new Date()));
    update();
    const id = setInterval(update, 1000 * 30);
    return () => clearInterval(id);
  }, []);
  return <span className="hidden sm:inline">{time && `${time} IST`}</span>;
}

const navLinks = [
  { href: "/", label: "Home", dir: "down" },
  { href: "/works", label: "Works", dir: "up" },
  { href: "/about", label: "About", dir: "left" },
  { href: "/resume", label: "Resume", dir: "right" },
];

export default function Navigation() {
  const pathname = usePathname();
  const section = pathname.startsWith("/projects/") ? "/works" : pathname;

  return (
    <header className="site-header">
      <div className="site-place">
        <Link href="/" data-transition-dir="down" aria-label="Sanidhya Vats, home">
          <span className="sm:hidden">SV</span>
          <span className="hidden sm:inline">Sanidhya Vats</span>
        </Link>
        <span className="hidden md:inline">New Delhi, IN</span>
        <DelhiClock />
      </div>
      <nav aria-label="Main navigation">
        <ul>
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} data-transition-dir={link.dir} className="nav-link" aria-current={section === link.href ? "page" : undefined}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
