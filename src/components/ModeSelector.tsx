import React from 'react';
import { LayoutGrid, Layers, MessageSquare, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

export type AppMode = 'compare' | 'aggregator' | 'debate' | 'router';

interface ModeSelectorProps {
    mode: AppMode;
    setMode: (mode: AppMode) => void;
}

export default function ModeSelector({ mode, setMode }: ModeSelectorProps) {
    const modes = [
        { id: 'compare', icon: LayoutGrid, label: 'Compare', desc: 'Side-by-side with scoring' },
        { id: 'aggregator', icon: Layers, label: 'Aggregator', desc: 'Synthesized mega-answer' },
        { id: 'debate', icon: MessageSquare, label: 'Debate', desc: 'AI vs AI showdown' },
        { id: 'router', icon: Zap, label: 'Smart Router', desc: 'Auto-picks the best model' },
    ];

    return (
        <div className="glass-card p-4 w-full max-w-4xl mx-auto flex flex-col md:flex-row gap-2">
            {modes.map((m) => {
                const Icon = m.icon;
                const isActive = mode === m.id;
                return (
                    <button
                        key={m.id}
                        onClick={() => setMode(m.id as AppMode)}
                        className={cn(
                            "flex-1 flex flex-col items-center justify-center p-4 rounded-xl transition-all duration-300 relative overflow-hidden group border",
                            isActive
                                ? "bg-violet-500/10 border-violet-500/50 shadow-[0_0_15px_rgba(139,92,246,0.15)]"
                                : "bg-transparent border-transparent hover:bg-slate-800/50 hover:border-slate-700"
                        )}
                    >
                        <Icon className={cn("w-6 h-6 mb-2 transition-colors", isActive ? "text-violet-400" : "text-slate-500 group-hover:text-slate-300")} />
                        <span className={cn("font-bold text-sm tracking-wide mb-1", isActive ? "text-violet-100" : "text-slate-400")}>{m.label}</span>
                        <span className="text-[10px] text-center text-slate-500">{m.desc}</span>
                        {isActive && (
                            <div className="absolute inset-0 border border-violet-500/20 rounded-xl bg-gradient-to-b from-violet-500/5 to-transparent pointer-events-none" />
                        )}
                    </button>
                );
            })}
        </div>
    );
}
