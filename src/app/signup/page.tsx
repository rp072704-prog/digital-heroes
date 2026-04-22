import { signup } from "../auth/actions";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function SignupPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative">
      <Link href="/" className="absolute top-8 left-8 text-slate-400 hover:text-white flex items-center gap-2">
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>
      <div className="w-full max-w-sm glass-card p-8">
        <h1 className="text-3xl font-display font-bold mb-2">Join the Movement</h1>
        <p className="text-slate-400 text-sm mb-8">Play hard. Do good.</p>
        <form action={signup} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-sm font-medium text-slate-300">Email</label>
            <input id="email" name="email" type="email" required className="bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-colors" />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="password" className="text-sm font-medium text-slate-300">Password</label>
            <input id="password" name="password" type="password" required minLength={6} className="bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-colors" />
          </div>
          <button type="submit" className="mt-4 bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary-hover transition-colors">
            Create Account
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account? <Link href="/login" className="text-primary hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
