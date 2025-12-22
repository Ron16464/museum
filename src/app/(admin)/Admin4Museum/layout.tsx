"use client";

import Link from "next/link";
import { LayoutDashboard, Upload, Settings, Palette, Users, Globe, LogOut } from "lucide-react";
import { getSupabaseBrowser } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export const dynamic = 'force-dynamic';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const supabase = getSupabaseBrowser();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen bg-neutral-100 dark:bg-neutral-900 font-sans">
      <aside className="w-64 bg-white dark:bg-neutral-800 border-r border-neutral-200 dark:border-neutral-700 hidden md:block shrink-0">
        <div className="p-6">
          <Link href="/Admin4Museum" className="text-xl font-bold tracking-tight uppercase">
            Museum CMS
          </Link>
        </div>
        <nav className="px-4 space-y-1">
          <Link href="/Admin4Museum" className="flex items-center px-4 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-700 rounded-md">
            <LayoutDashboard className="w-4 h-4 mr-3" /> Dashboard
          </Link>
          <div className="pt-4 pb-2 px-4 text-xs font-semibold text-neutral-400 uppercase tracking-wider">
            Content
          </div>
          <Link href="/Admin4Museum/ingest" className="flex items-center px-4 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-700 rounded-md">
            <Upload className="w-4 h-4 mr-3" /> Ingest Art
          </Link>
          <Link href="/Admin4Museum/artists" className="flex items-center px-4 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-700 rounded-md">
            <Users className="w-4 h-4 mr-3" /> Artists
          </Link>
          <Link href="/Admin4Museum/movements" className="flex items-center px-4 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-700 rounded-md">
            <Palette className="w-4 h-4 mr-3" /> Movements
          </Link>
           <div className="pt-4 pb-2 px-4 text-xs font-semibold text-neutral-400 uppercase tracking-wider">
            System
          </div>
           <Link href="/Admin4Museum/settings" className="flex items-center px-4 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-700 rounded-md">
            <Settings className="w-4 h-4 mr-3" /> Site Settings
          </Link>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 rounded-md"
          >
            <LogOut className="w-4 h-4 mr-3" /> Logout
          </button>
          <Link href="/" className="flex items-center px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20 rounded-md">
            <Globe className="w-4 h-4 mr-3" /> View Website
          </Link>
        </nav>
      </aside>
      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>
    </div>
  );
}
