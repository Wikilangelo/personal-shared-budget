"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CirclePlus,
  Ellipsis,
  Home,
  List,
} from "lucide-react";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/add", label: "Aggiungi", icon: CirclePlus, prominent: true },
  { href: "/transactions", label: "Transazioni", icon: List },
  { href: "/overview", label: "Overview", icon: BarChart3 },
  { href: "/more", label: "Altro", icon: Ellipsis },
];

export function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigazione principale"
      className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[430px] px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-5 rounded-[1.75rem] border bg-white/95 px-2 py-2 shadow-nav backdrop-blur">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isMoreRoute =
            item.href === "/more" &&
            ["/more", "/profile", "/settings", "/categories"].some((route) =>
              pathname.startsWith(route),
            );
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href) || isMoreRoute;

          return (
            <Link
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[11px] font-medium text-slate-500 transition",
                isActive && "text-primary",
                item.prominent && isActive && "text-primary",
              )}
              href={item.href}
              key={item.href}
            >
              <span
                className={cn(
                  "grid h-7 w-7 place-items-center rounded-full transition",
                  item.prominent && "bg-primary text-white shadow-sm",
                  isActive && !item.prominent && "bg-primary-soft text-primary",
                )}
              >
                <Icon className="h-4 w-4" strokeWidth={2.2} />
              </span>
              {isActive ? (
                <motion.span
                  className="h-1 w-1 rounded-full bg-primary"
                  layoutId="bottom-nav-dot"
                  transition={{ duration: 0.18, ease: "easeOut" }}
                />
              ) : null}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
