"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppStore } from "../store/useAppStore";

export default function Navbar() {
  const { user, logout } = useAppStore();
  const pathname = usePathname();

  // Hide the global navbar on the dashboard (it has its own top bar)
  if (pathname === "/dashboard") return null;

  // On the landing page, we can make it transparent/absolute so it blends nicely.
  // On other pages, we give it a solid blur background.
  const isLanding = pathname === "/";

  return (
    <nav className={`w-full z-50 ${isLanding ? 'absolute top-0 left-0 right-0 bg-transparent' : 'sticky top-0 bg-[#05050A]/80 backdrop-blur-xl border-b border-white/10'}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-indigo-500/20">AG</div>
          <span className="text-white font-bold tracking-wide hidden sm:block">AgentBook</span>
        </Link>
        
        <div className="flex items-center gap-4 sm:gap-6 text-sm">
          <Link href="/provider" className="text-slate-300 hover:text-white transition-colors hidden md:block">Find Providers</Link>
          <Link href="/provider-registration" className="text-slate-300 hover:text-white transition-colors hidden md:block">Become a Provider</Link>
          
          <div className="flex items-center gap-2 ml-2 md:ml-4">
            {!user ? (
              <>
                <Link href="/signup" className="px-3 sm:px-4 py-2 text-slate-300 hover:text-white transition-colors font-medium">
                  Sign Up
                </Link>
                <Link href="/login" className="font-medium text-white/90 hover:text-white transition-colors bg-indigo-600/20 hover:bg-indigo-600/40 px-4 sm:px-5 py-2 rounded-full backdrop-blur-md border border-indigo-500/30">
                  Log In
                </Link>
              </>
            ) : (
              <>
                <button onClick={() => logout()} className="px-3 sm:px-4 py-2 text-slate-300 hover:text-red-400 transition-colors font-medium">
                  Log Out
                </button>
                <Link href="/dashboard" className="font-medium text-white/90 hover:text-white transition-colors bg-indigo-600/20 hover:bg-indigo-600/40 px-4 sm:px-5 py-2 rounded-full backdrop-blur-md border border-indigo-500/30">
                  Dashboard
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
