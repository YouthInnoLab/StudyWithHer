"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MessageSquare, BookOpen, Settings, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", href: "/", icon: Home },
    { name: "AI Study Buddy", href: "/chat", icon: MessageSquare },
    { name: "Library", href: "/library", icon: BookOpen },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <div className="w-64 h-screen border-r border-slate-800/60 bg-slate-900/50 backdrop-blur-xl flex flex-col hidden md:flex">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-gradient-to-br from-fuchsia-500 to-cyan-500 p-2 rounded-xl text-white">
          <Sparkles className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-400 to-cyan-400">
          StudyWithHer
        </h1>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link key={item.name} href={item.href}>
              <span className="relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors group">
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-fuchsia-500/10 rounded-xl border border-fuchsia-500/20"
                    initial={false}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <Icon
                  className={`w-5 h-5 relative z-10 transition-colors ${
                    isActive ? "text-fuchsia-400" : "text-slate-400 group-hover:text-slate-200"
                  }`}
                />
                <span
                  className={`relative z-10 transition-colors ${
                    isActive ? "text-fuchsia-100" : "text-slate-400 group-hover:text-slate-200"
                  }`}
                >
                  {item.name}
                </span>
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800/60">
        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
          <p className="text-xs text-slate-400 mb-2">Hackathon Demo</p>
          <div className="w-full bg-slate-700 rounded-full h-1.5 mb-1">
            <div className="bg-gradient-to-r from-fuchsia-500 to-cyan-500 h-1.5 rounded-full w-[70%]"></div>
          </div>
          <p className="text-[10px] text-right text-slate-500">70% to goal</p>
        </div>
      </div>
    </div>
  );
}
