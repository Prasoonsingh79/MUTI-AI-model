'use client';

import React from 'react';
import { Send } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuestionInputProps {
    question: string;
    setQuestion: (val: string) => void;
    onAskAll: () => void;
    isAsking: boolean;
}

export default function QuestionInput({ question, setQuestion, onAskAll, isAsking }: QuestionInputProps) {
    return (
        <div className="glass-card p-6 w-full max-w-2xl mx-auto space-y-6">
            <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 ml-1">Your Question</label>
                <textarea
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ask anything you&apos;d like to compare across different AI models..."
                    className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-4 text-slate-100 placeholder:text-slate-500 min-h-[120px] focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all resize-none"
                />
            </div>

            <button
                onClick={onAskAll}
                disabled={isAsking || !question.trim()}
                className={cn(
                    "flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-white transition-all duration-300",
                    "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500",
                    "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100",
                    "shadow-lg shadow-violet-500/20 active:scale-95 group"
                )}
            >
                {isAsking ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                    <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                )}
                Ask All Models
            </button>
        </div>
    );
}
