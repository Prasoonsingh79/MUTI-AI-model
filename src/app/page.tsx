'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Sparkles, ArrowRight, Zap, Shield, Globe } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function Home() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0B] relative overflow-hidden font-sans">
      {/* Dynamic Background */}
      <div className="fixed top-[-20%] left-[-10%] w-[800px] h-[800px] bg-violet-600/20 blur-[150px] rounded-full mix-blend-screen pointer-events-none animate-pulse-slow" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[800px] h-[800px] bg-fuchsia-600/20 blur-[150px] rounded-full mix-blend-screen pointer-events-none animate-pulse-slow" style={{ animationDelay: '2s' }} />
      <div className="fixed top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-sky-600/10 blur-[180px] rounded-full pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay" />

      <Navbar />

      <main className="relative z-10 pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto flex flex-col items-center justify-center min-h-[90vh] text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col items-center max-w-4xl"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm font-medium backdrop-blur-md mb-8 shadow-2xl"
          >
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span className="bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent font-bold">The Future of AI is Omni-Model</span>
          </motion.div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[1] mb-8 drop-shadow-2xl">
            Unleash the <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 animate-gradient-x">
              Ultimate
            </span> Engine
          </h1>

          {/* Subtext */}
          <p className="text-lg sm:text-2xl text-slate-400 mb-12 max-w-2xl leading-relaxed font-light">
            Why settle for one AI when you can wield them all? Chat, compare, synthesize, and debate using the world's most powerful LLMs simultaneously.
          </p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <Link
              href="/sign-up"
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-black font-bold text-lg rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95 w-full sm:w-auto shadow-[0_0_40px_rgba(255,255,255,0.3)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-violet-200 to-fuchsia-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <span className="relative z-10 flex items-center gap-2">
                Get Started Free <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link
              href="/sign-in"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold text-lg rounded-full transition-all w-full sm:w-auto hover:border-violet-500/50"
            >
              Log into Workspace
            </Link>
          </motion.div>
        </motion.div>

        {/* Feature Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl"
        >
          <div className="glass-card p-8 rounded-3xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent text-left group hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 rounded-2xl bg-violet-500/20 flex items-center justify-center mb-6 text-violet-400 group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Lightning Fast</h3>
            <p className="text-slate-400 text-sm leading-relaxed">Ping multiple models at exactly the same time. Zero latency bottleneck routing directly to Anthropic, OpenAI, and Google.</p>
          </div>

          <div className="glass-card p-8 rounded-3xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent text-left group hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 rounded-2xl bg-fuchsia-500/20 flex items-center justify-center mb-6 text-fuchsia-400 group-hover:scale-110 transition-transform">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Omni-Model Support</h3>
            <p className="text-slate-400 text-sm leading-relaxed">Don't guess which model is best. Command them all in a single prompt and watch the engine synthesize the ultimate truth.</p>
          </div>

          <div className="glass-card p-8 rounded-3xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent text-left group hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center mb-6 text-indigo-400 group-hover:scale-110 transition-transform">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Secure Sandbox</h3>
            <p className="text-slate-400 text-sm leading-relaxed">State-of-the-art visual architecture and local-first key storage. Your API keys never leave your browser for maximum security.</p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
