'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LogOut, CheckCircle2, Bot } from 'lucide-react';
import Link from 'next/link';

export default function SignOut() {
    const [stage, setStage] = useState<'signing-out' | 'done'>('signing-out');

    useEffect(() => {
        const timer = setTimeout(() => {
            localStorage.removeItem('user');
            setStage('done');
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <main className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[#0A0A0B]">
            {/* Background Effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-[400px] bg-sky-500/10 blur-[150px] rounded-full pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: 'spring' }}
                className="w-full max-w-sm relative z-10"
            >
                <div className="glass-card p-10 rounded-3xl border border-white/5 shadow-2xl backdrop-blur-xl bg-black/60 flex flex-col items-center justify-center text-center">

                    <div className="relative mb-6">
                        <motion.div
                            initial={false}
                            animate={{
                                rotate: stage === 'signing-out' ? 360 : 0,
                                scale: stage === 'done' ? 1.1 : 1
                            }}
                            transition={{
                                rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                                scale: { type: 'spring', stiffness: 200, damping: 10 }
                            }}
                            className="w-20 h-20 rounded-full bg-slate-900/80 border border-slate-700/50 flex items-center justify-center relative z-10"
                        >
                            {stage === 'signing-out' ? (
                                <LogOut className="w-8 h-8 text-sky-400" />
                            ) : (
                                <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                            )}
                        </motion.div>
                        {stage === 'signing-out' && (
                            <motion.div
                                className="absolute inset-0 rounded-full border-t-2 border-r-2 border-sky-500/50"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                            />
                        )}
                    </div>

                    <motion.h1
                        key={stage}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-2xl font-bold text-white mb-2"
                    >
                        {stage === 'signing-out' ? 'Signing Out...' : 'See you soon!'}
                    </motion.h1>

                    <motion.p
                        key={`${stage}-subtitle`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-slate-400 text-sm mb-8"
                    >
                        {stage === 'signing-out'
                            ? 'Securely disconnecting from UnivAI Intelligence Engine.'
                            : 'You have been safely logged out of your account.'}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: stage === 'done' ? 1 : 0, height: stage === 'done' ? 'auto' : 0 }}
                        className="w-full overflow-hidden"
                    >
                        <Link
                            href="/"
                            className="w-full py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium rounded-xl flex items-center justify-center gap-2 transition-all group"
                        >
                            <Bot className="w-5 h-5 text-slate-400 group-hover:text-slate-200 transition-colors" />
                            <span>Return to Core</span>
                        </Link>
                    </motion.div>
                </div>
            </motion.div>
        </main>
    );
}
