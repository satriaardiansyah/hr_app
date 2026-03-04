"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Users, Calendar, Wallet } from "lucide-react";

const menu = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Employee",
    href: "/employee",
    icon: Users,
  },
  {
    name: "Attendance",
    href: "/attendance",
    icon: Calendar,
  },
  {
    name: "Payroll",
    href: "/payroll",
    icon: Wallet,
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 h-screen border-r bg-background p-4">
      <h2 className="text-xl font-bold mb-6">HR System</h2>

      <div className="space-y-2">
        {menu.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 p-2 rounded-lg transition",
                active
                  ? "bg-primary text-white"
                  : "hover:bg-muted"
              )}
            >
              <Icon size={18} />
              {item.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
}