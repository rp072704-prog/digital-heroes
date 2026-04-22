"use client";

import { motion } from "framer-motion";
import { ArrowRight, Trophy, Heart, Shuffle } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex-1 w-full flex flex-col items-center overflow-hidden">
      {/* Navigation */}
      <nav className="w-full border-b border-white/5 bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-display font-bold text-2xl tracking-tighter">
            Digital<span className="text-primary">Heroes</span>
          </div>
          <div className="flex gap-4 items-center">
            <Link href="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
              Sign In
            </Link>
            <Link href="/signup" className="text-sm font-medium bg-white text-black px-5 py-2.5 rounded-full hover:bg-slate-200 transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="w-full relative py-32 flex flex-col items-center justify-center min-h-[85vh]">
        {/* Abstract Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[300px] bg-accent/20 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-6 text-center z-10 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass mb-8 text-sm text-slate-300"
          >
            <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse"></span>
            A new standard for competitive impact
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-6xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tight"
          >
            Play to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Win.</span><br/>
            Play to <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">Give.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl font-light"
          >
            Track your performance, enter the monthly algorithm-driven prize draw, and support charities you care about. Not your traditional golf club.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/signup" className="group relative px-8 py-4 bg-primary text-white rounded-full font-semibold overflow-hidden transition-all hover:scale-105 shadow-[0_0_40px_rgba(99,102,241,0.4)]">
              <span className="relative z-10 flex items-center gap-2">
                Join the Platform <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-hover opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="w-full max-w-7xl mx-auto px-6 py-24 z-10">
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Trophy className="w-6 h-6 text-primary" />}
            title="Performance Tracking"
            desc="Enter your latest scores cleanly and efficiently. We automatically maintain your 5-score rolling average."
            delay={0.1}
          />
          <FeatureCard 
            icon={<Shuffle className="w-6 h-6 text-accent" />}
            title="Algorithmic Draws"
            desc="Every month, your tracked scores enter our algorithm-driven draw. Match 3, 4, or 5 numbers to win the prize pool."
            delay={0.2}
          />
          <FeatureCard 
            icon={<Heart className="w-6 h-6 text-rose-500" />}
            title="Meaningful Impact"
            desc="A percentage of your subscription automatically goes to the charity of your choice. Play with purpose."
            delay={0.3}
          />
        </div>
      </section>
    </main>
  );
}

function FeatureCard({ icon, title, desc, delay }: { icon: React.ReactNode, title: string, desc: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="glass-card p-8 flex flex-col gap-4 group hover:border-white/10 transition-colors"
    >
      <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="text-slate-400 font-light leading-relaxed">
        {desc}
      </p>
    </motion.div>
  );
}
