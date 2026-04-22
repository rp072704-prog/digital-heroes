import { createClient } from "@/lib/supabase/server";
import { Heart, Activity, CheckCircle, AlertTriangle } from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  // Fetch profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user?.id)
    .single();

  const isSubscribed = profile?.subscription_status === 'active';

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display font-bold">Overview</h1>
          <p className="text-slate-400 text-sm mt-1">Welcome back, {user?.email}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Subscription Status */}
        <div className="glass-card p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-medium text-slate-300">Subscription</h2>
            {isSubscribed ? (
              <CheckCircle className="w-5 h-5 text-accent" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-rose-500" />
            )}
          </div>
          <div className="text-2xl font-bold">
            {isSubscribed ? 'Active' : 'Inactive'}
          </div>
          {!isSubscribed && (
            <button className="mt-auto bg-primary text-sm font-medium py-2 rounded-lg hover:bg-primary-hover">
              Subscribe Now
            </button>
          )}
        </div>

        {/* Charity Impact */}
        <div className="glass-card p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-medium text-slate-300">Charity Impact</h2>
            <Heart className="w-5 h-5 text-rose-500" />
          </div>
          <div className="text-2xl font-bold">
            {profile?.contribution_percentage || 10}%
          </div>
          <p className="text-sm text-slate-400 mt-auto">
            of your subscription supports your chosen charity.
          </p>
        </div>

        {/* Total Winnings */}
        <div className="glass-card p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-medium text-slate-300">Total Winnings</h2>
            <Activity className="w-5 h-5 text-primary" />
          </div>
          <div className="text-2xl font-bold">
            $0.00
          </div>
          <p className="text-sm text-slate-400 mt-auto">
            Current Payment Status: N/A
          </p>
        </div>
      </div>
    </div>
  );
}
