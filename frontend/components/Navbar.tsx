"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAppStore } from "../store/useAppStore";

export default function Navbar() {
  const { user, logout } = useAppStore();
  const router = useRouter();
  const pathname = usePathname();

  const isAuth = !!user;

  // STRICT MOBILE APP FEEL: If logged in, NEVER show the top web-style navbar.
  // The user will only use the BottomTabBar for navigation.
  if (isAuth) return null;

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href={isAuth ? "/dashboard" : "/"} className="flex items-center gap-2.5 font-bold text-lg">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-black">AG</div>
          <span className="gradient-text">AgentBook</span>
        </Link>

        {/* Desktop links — only when NOT on authenticated app pages (handled by bottom tab) */}
        {!isAuth && (
          <div className="hidden md:flex items-center gap-8 text-sm">
            <Link href="/provider" className="text-slate-400 hover:text-white transition-colors">Find Providers</Link>
            <Link href="/provider-registration" className="text-slate-400 hover:text-white transition-colors">Become a Provider</Link>
          </div>
        )}

        <div className="flex items-center gap-2">
          <Link href="/login" className="px-4 py-2 text-sm text-slate-300 hover:text-white transition-colors">Login</Link>
          <Link href="/signup" className="px-4 py-2 text-sm rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-all">Sign Up</Link>
        </div>
      </div>
    </nav>
  );
}
