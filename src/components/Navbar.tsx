'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bot, LogIn, UserPlus, LogOut, User as UserIcon, Settings, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [user, setUser] = useState<{ name: string; email: string } | null>(null);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    useEffect(() => {
        // Check local storage for user on mount
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error(e);
            }
        }
    }, []);

    return (
        <nav className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-black/40 backdrop-blur-xl">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
                        <Bot className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-white font-bold tracking-tight text-lg">UnivAI</span>
                </Link>
                <div className="flex items-center gap-3 sm:gap-6 relative">
                    {user ? (
                        <div className="relative">
                            <button
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                                className="flex items-center gap-3 px-2 py-1.5 rounded-xl hover:bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                            >
                                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-sm shadow-md">
                                    {user.name.charAt(0).toUpperCase() || 'U'}
                                </div>
                                <div className="hidden sm:flex flex-col items-start leading-none">
                                    <span className="text-sm font-semibold text-slate-200 capitalize">{user.name}</span>
                                    <span className="text-xs text-slate-500">{user.email}</span>
                                </div>
                                <ChevronDown className="w-4 h-4 text-slate-400" />
                            </button>

                            {/* Dropdown Menu */}
                            <AnimatePresence>
                                {dropdownOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        transition={{ duration: 0.15 }}
                                        className="absolute right-0 mt-3 w-56 rounded-2xl bg-[#111113] border border-white/10 shadow-2xl overflow-hidden backdrop-blur-xl"
                                    >
                                        <div className="p-4 border-b border-white/5 sm:hidden">
                                            <p className="text-sm font-semibold text-white truncate">{user.name}</p>
                                            <p className="text-xs text-slate-400 truncate">{user.email}</p>
                                        </div>
                                        <div className="p-2 flex flex-col gap-1">
                                            <Link
                                                href="/engine"
                                                onClick={() => setDropdownOpen(false)}
                                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                                            >
                                                <Bot className="w-4 h-4 text-violet-400" /> AI Engine
                                            </Link>
                                            <Link
                                                href="#"
                                                onClick={() => setDropdownOpen(false)}
                                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                                            >
                                                <Settings className="w-4 h-4 text-slate-400" /> Settings
                                            </Link>
                                        </div>
                                        <div className="p-2 border-t border-white/5">
                                            <Link
                                                href="/sign-out"
                                                onClick={() => setDropdownOpen(false)}
                                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors w-full text-left"
                                            >
                                                <LogOut className="w-4 h-4" /> Sign Out
                                            </Link>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <>
                            <Link href="/sign-in" className="text-sm font-medium text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors">
                                <LogIn className="w-4 h-4 hidden sm:block" /> Sign In
                            </Link>
                            <Link href="/sign-up" className="text-sm font-medium text-white bg-white/10 hover:bg-white/20 border border-white/10 px-4 py-1.5 rounded-xl flex items-center gap-1.5 transition-all">
                                <UserPlus className="w-4 h-4 hidden sm:block" /> Sign Up
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
