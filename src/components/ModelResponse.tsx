'use client';

import React from 'react';
import { Bot, AlertCircle, Copy, Check, Timer, Type } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface ModelResponseProps {
    modelName: string;
    content: string;
    isLoading: boolean;
    error?: string;
    color: string;
    duration?: number;
    wordCount?: number;
}

export default function ModelResponse({ modelName, content, isLoading, error, color, duration, wordCount }: ModelResponseProps) {
    const [copied, setCopied] = useState(false);

    const copyToClipboard = () => {
        navigator.clipboard.writeText(content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="glass-card flex flex-col h-full min-h-[400px]">
            <div className="p-4 border-b border-white/5 flex items-center justify-between bg-slate-900/40 rounded-t-2xl">
                <div className="flex items-center gap-2">
                    <div className={cn("w-2 h-2 rounded-full", isLoading ? "animate-pulse" : "", color)} />
                    <h3 className="font-bold text-slate-100 uppercase tracking-wider text-xs">{modelName}</h3>
                </div>
                {content && !isLoading && !error && (
                    <button
                        onClick={copyToClipboard}
                        className="p-1.5 text-slate-500 hover:text-slate-300 transition-colors"
                    >
                        {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                )}
            </div>

            <div className="p-5 flex-1 overflow-y-auto custom-scrollbar relative">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center h-full space-y-4">
                        <div className="w-10 h-10 border-4 border-white/5 border-t-violet-500 rounded-full animate-spin" />
                        <p className="text-sm text-slate-400 animate-pulse font-mono tracking-widest uppercase">Computing...</p>
                    </div>
                ) : error ? (
                    <div className="flex flex-col items-center justify-center h-full text-center space-y-3 px-4">
                        <AlertCircle className="w-10 h-10 text-rose-500/50" />
                        <p className="text-sm text-rose-400 font-medium">{error}</p>
                    </div>
                ) : content ? (
                    <div className="prose prose-invert prose-sm max-w-none text-slate-300">
                        <p className="leading-relaxed whitespace-pre-wrap">{content}</p>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center opacity-30">
                        <Bot className="w-12 h-12 mb-4" />
                        <p className="text-sm font-medium tracking-wide">Waiting for prompt...</p>
                    </div>
                )}
            </div>

            {(duration !== undefined && duration > 0) || (wordCount !== undefined && wordCount > 0) ? (
                <div className="p-3 border-t border-white/5 bg-slate-950/50 flex justify-between items-center text-xs text-slate-400 font-mono rounded-b-2xl">
                    <div className="flex gap-4">
                        {duration !== undefined && duration > 0 && (
                            <div className="flex items-center gap-1">
                                <Timer className="w-3 h-3 text-emerald-400" />
                                <span>{(duration / 1000).toFixed(2)}s</span>
                            </div>
                        )}
                        {wordCount !== undefined && wordCount > 0 && (
                            <div className="flex items-center gap-1">
                                <Type className="w-3 h-3 text-sky-400" />
                                <span>{wordCount} w</span>
                            </div>
                        )}
                    </div>
                    {duration !== undefined && duration > 0 && wordCount !== undefined && wordCount > 0 && (
                        <div className="text-[10px] uppercase text-violet-400/80 tracking-widest">
                            {Math.round(wordCount / (duration / 1000))} w/s score
                        </div>
                    )}
                </div>
            ) : null}
        </div>
    );
}
