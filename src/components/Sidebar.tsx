"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  UserCircle,
  GitBranch,
  FileText,
  Settings,
  Menu,
  X,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Leads", href: "/leads", icon: Users },
  { name: "Employees", href: "/employees", icon: UserCircle },
  { name: "Workflows", href: "/workflows", icon: GitBranch },
  { name: "Documents", href: "/documents", icon: FileText },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Mobile hamburger button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="fixed top-4 left-4 z-50 rounded-xl bg-white/5 p-2 backdrop-blur-xl border border-white/10 lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-6 w-6 text-white" />
      </button>

      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-72 border-r border-white/10 bg-black/80 backdrop-blur-xl transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Logo area */}
          <div className="flex items-center justify-between px-6 py-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500/20">
                <GitBranch className="h-5 w-5 text-primary-500" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">JAS</h1>
                <p className="text-xs text-white/50">Automation OS</p>
              </div>
            </div>
            <button
              onClick={() => setIsMobileOpen(false)}
              className="rounded-lg p-1 text-white/50 hover:text-white lg:hidden"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-3 py-4">
            {navigation.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-primary-500/10 text-primary-500 border border-primary-500/20"
                      : "text-white/60 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* User section */}
          <div className="border-t border-white/10 px-4 py-4">
            <div className="flex items-center gap-3 rounded-2xl px-3 py-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-500/20">
                <span className="text-sm font-medium text-primary-500">JA</span>
              </div>
              <div>
                <p className="text-sm font-medium text-white">JAS Admin</p>
                <p className="text-xs text-white/40">admin@jas.com</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
