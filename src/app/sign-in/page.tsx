'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Mail, Lock, ArrowRight, Github, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function SignIn() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate sign in delay
        setTimeout(() => {
            // Save dummy user to local storage for the Navbar to read
            const firstName = email.split('@')[0];
            localStorage.setItem('user', JSON.stringify({ name: firstName, email }));

            setIsLoading(false);
            window.location.href = '/engine';
        }, 1500);
    };

    return (
        <main className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[#0A0A0B]">
            {/* Background Effects */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[500px] bg-violet-600/20 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-[-20%] w-[500px] h-[500px] bg-fuchsia-600/10 blur-[100px] rounded-full pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="w-full max-w-md relative z-10"
            >
                <div className="glass-card p-8 sm:p-10 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-xl bg-black/40">
                    <div className="flex flex-col items-center justify-center mb-8">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                            className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-violet-600 to-fuchsia-600 flex items-center justify-center shadow-[0_0_30px_rgba(139,92,246,0.3)] mb-4"
                        >
                            <Bot className="w-8 h-8 text-white" />
                        </motion.div>
                        <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
                        <p className="text-slate-400 text-sm text-center">
                            Enter your credentials to access the AI Engine.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider ml-1">Email Adddress</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-violet-400 transition-colors" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="agent@univai.com"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <div className="flex items-center justify-between ml-1">
                                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Password</label>
                                <a href="#" className="text-xs text-violet-400 hover:text-violet-300 transition-colors">Forgot Pwd?</a>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-violet-400 transition-colors" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
                                    required
                                />
                            </div>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3 px-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-medium rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-violet-500/25 disabled:opacity-70 disabled:cursor-not-allowed group mt-2"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    <span>Sign In</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </motion.button>
                    </form>

                    <div className="mt-8 flex items-center gap-4 before:h-px before:flex-1 before:bg-white/10 after:h-px after:flex-1 after:bg-white/10 text-xs text-slate-500 font-medium uppercase tracking-wider">
                        Or continue with
                    </div>

                    <div className="mt-6 flex gap-4">
                        <button className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl flex flex-col items-center justify-center gap-2 transition-colors group">
                            <Github className="w-5 h-5 text-slate-300 group-hover:text-white transition-colors" />
                            <span className="text-xs font-semibold text-slate-400 group-hover:text-slate-300">GitHub</span>
                        </button>
                        <button className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl flex flex-col items-center justify-center gap-2 transition-colors group">
                            <Sparkles className="w-5 h-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
                            <span className="text-xs font-semibold text-slate-400 group-hover:text-slate-300">Google</span>
                        </button>
                    </div>

                    <p className="mt-8 text-center text-sm text-slate-400">
                        Don't have an account? <Link href="/sign-up" className="text-violet-400 hover:text-violet-300 font-medium">Sign Up</Link>
                    </p>
                </div>
            </motion.div>
        </main>
    );
}
