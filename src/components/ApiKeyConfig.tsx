'use client';

import React, { useState } from 'react';
import { Key, Eye, EyeOff, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ApiKeyConfigProps {
    keys: {
        openai: string;
        claude: string;
        gemini: string;
        cohere: string;
    };
    setKeys: React.Dispatch<React.SetStateAction<{
        openai: string;
        claude: string;
        gemini: string;
        cohere: string;
    }>>;
}

export default function ApiKeyConfig({ keys, setKeys }: ApiKeyConfigProps) {
    const [showKeys, setShowKeys] = useState<{ [key: string]: boolean }>({});

    const toggleVisibility = (model: string) => {
        setShowKeys(prev => ({ ...prev, [model]: !prev[model] }));
    };

    const handleChange = (model: keyof typeof keys, value: string) => {
        setKeys(prev => ({ ...prev, [model]: value }));
    };

    const providers = [
        { id: 'openai', name: 'OpenAI GPT API Key', placeholder: 'Enter OpenAI GPT API key...' },
        { id: 'claude', name: 'Claude API Key', placeholder: 'Enter Claude API key...' },
        { id: 'gemini', name: 'Gemini API Key', placeholder: 'Enter Gemini API key...' },
        { id: 'cohere', name: 'Cohere API Key', placeholder: 'Enter Cohere API key...' },
    ];

    return (
        <div className="glass-card p-6 w-full max-w-2xl mx-auto space-y-6">
            <div className="flex items-center gap-2 mb-4">
                <Key className="w-5 h-5 text-violet-400" />
                <h2 className="text-xl font-semibold">API Keys Configuration</h2>
            </div>

            <div className="space-y-4">
                {providers.map((provider) => (
                    <div key={provider.id} className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 ml-1">{provider.name}</label>
                        <div className="relative group">
                            <input
                                type={showKeys[provider.id] ? 'text' : 'password'}
                                value={keys[provider.id as keyof typeof keys]}
                                onChange={(e) => handleChange(provider.id as keyof typeof keys, e.target.value)}
                                placeholder={provider.placeholder}
                                className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all"
                            />
                            <button
                                onClick={() => toggleVisibility(provider.id)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-300 transition-colors"
                                type="button"
                            >
                                {showKeys[provider.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-violet-500/10 border border-violet-500/20 text-blue-300 text-sm leading-relaxed">
                <Info className="w-5 h-5 flex-shrink-0 text-violet-400 mt-0.5" />
                <p>
                    <span className="font-bold text-yellow-400">Tip:</span> This app makes direct API calls to the respective services.
                    Make sure you have valid API keys and sufficient credits for each service you want to use.
                </p>
            </div>
        </div>
    );
}
