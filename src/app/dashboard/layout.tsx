import { logout } from "../auth/actions";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LogOut, Home, User, Trophy } from "lucide-react";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  
  if (error || !data?.user) {
    redirect("/login");
  }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="w-full border-b border-white/5 bg-surface/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-display font-bold text-xl">
            Digital<span className="text-primary">Heroes</span> Dashboard
          </div>
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="text-sm text-slate-300 hover:text-white flex items-center gap-2">
              <Home className="w-4 h-4" /> Home
            </Link>
            <Link href="/dashboard/scores" className="text-sm text-slate-300 hover:text-white flex items-center gap-2">
              <Trophy className="w-4 h-4" /> Scores
            </Link>
            <div className="h-4 w-px bg-white/10" />
            <form action={logout}>
              <button type="submit" className="text-sm text-rose-400 hover:text-rose-300 flex items-center gap-2 transition-colors">
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="flex-1 max-w-7xl mx-auto w-full p-6">
        {children}
      </main>
    </div>
  );
}
