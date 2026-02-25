'use client';

import React, { useState } from 'react';
import { Bot, Github, ExternalLink, Sparkles, Layers, MessageSquare, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import ApiKeyConfig from '@/components/ApiKeyConfig';
import QuestionInput from '@/components/QuestionInput';
import ModelResponse from '@/components/ModelResponse';
import ModeSelector, { AppMode } from '@/components/ModeSelector';
import axios from 'axios';
import { cn } from '@/lib/utils';

type ModelKey = 'openai' | 'claude' | 'gemini' | 'cohere';

export default function Home() {
  const [mode, setMode] = useState<AppMode>('compare');
  const [keys, setKeys] = useState({
    openai: '', claude: '', gemini: '', cohere: '',
  });

  const [question, setQuestion] = useState('');
  const [isAsking, setIsAsking] = useState(false);

  // Track responses for "compare" and individual models
  const [responses, setResponses] = useState({
    openai: { content: '', isLoading: false, error: '', duration: 0, wordCount: 0 },
    claude: { content: '', isLoading: false, error: '', duration: 0, wordCount: 0 },
    gemini: { content: '', isLoading: false, error: '', duration: 0, wordCount: 0 },
    cohere: { content: '', isLoading: false, error: '', duration: 0, wordCount: 0 },
  });

  // Special state for Aggregator
  const [aggregatorStats, setAggregatorStats] = useState({
    content: '', isLoading: false, error: '', duration: 0, synthesizing: false
  });

  // Special state for Router
  const [routerStats, setRouterStats] = useState({
    modelPicked: '', content: '', isLoading: false, error: '', deciding: false, reason: ''
  });

  // Special state for Debate
  const [debateLog, setDebateLog] = useState<{ model: string; role: string; content: string; isLoading?: boolean }[]>([]);

  const callModel = async (model: ModelKey, prompt: string, systemPrompt?: string) => {
    if (!keys[model]) return { error: `No ${model} API key` };
    const start = performance.now();
    try {
      const res = await axios.post('/api/ask', { model, prompt, apiKey: keys[model], systemPrompt });
      const duration = performance.now() - start;
      const content = res.data.content;
      const wordCount = content.split(/\s+/).filter((w: string) => w.length > 0).length;
      return { content, duration, wordCount, error: '' };
    } catch (err: any) {
      return { error: err.response?.data?.error || 'Failed to fetch', duration: performance.now() - start };
    }
  };

  const runCompare = async () => {
    const resetResponses = {
      openai: { content: '', isLoading: !!keys.openai, error: keys.openai ? '' : 'No API key', duration: 0, wordCount: 0 },
      claude: { content: '', isLoading: !!keys.claude, error: keys.claude ? '' : 'No API key', duration: 0, wordCount: 0 },
      gemini: { content: '', isLoading: !!keys.gemini, error: keys.gemini ? '' : 'No API key', duration: 0, wordCount: 0 },
      cohere: { content: '', isLoading: !!keys.cohere, error: keys.cohere ? '' : 'No API key', duration: 0, wordCount: 0 },
    };
    setResponses(resetResponses);

    const callAndUpdate = async (m: ModelKey) => {
      if (!keys[m]) return;
      const result = await callModel(m, question);
      setResponses(prev => ({
        ...prev,
        [m]: { ...result, isLoading: false }
      }));
      return { model: m, ...result };
    };

    return await Promise.all([
      callAndUpdate('openai'), callAndUpdate('claude'),
      callAndUpdate('gemini'), callAndUpdate('cohere'),
    ]);
  };

  const runAggregator = async () => {
    setAggregatorStats({ content: '', isLoading: true, error: '', duration: 0, synthesizing: false });
    // First get all models' answers
    const start = performance.now();
    const results = await runCompare();

    setAggregatorStats(prev => ({ ...prev, synthesizing: true }));

    // Build synthesis prompt
    let synthesisPrompt = `You are a Smart Aggregator. Synthesize a definitive answer from these AI responses to the user's prompt: "${question}"\n\n`;
    results.forEach(res => {
      if (res && res.content && !res.error) synthesisPrompt += `${res.model.toUpperCase()}: ${res.content}\n\n`;
    });

    // Pick highest tier model available for aggregation
    const aggregatorModel: ModelKey | undefined = keys.openai ? 'openai' : (keys.claude ? 'claude' : (keys.gemini ? 'gemini' : (keys.cohere ? 'cohere' : undefined)));
    if (!aggregatorModel) {
      setAggregatorStats({ content: '', isLoading: false, error: 'No valid keys for aggregator', synthesizing: false, duration: 0 });
      return;
    }

    const aggResult = await callModel(aggregatorModel, synthesisPrompt, "You are a master synthesizer determining the ultimate truth.");

    setAggregatorStats({
      content: aggResult.content || '',
      isLoading: false,
      error: aggResult.error || '',
      synthesizing: false,
      duration: performance.now() - start
    });
  };

  const runRouter = async () => {
    setRouterStats({ modelPicked: '', content: '', isLoading: true, error: '', deciding: true, reason: '' });

    // Let OpenAI or Claude do the routing logic if available. Otherwise Gemini, etc.
    const routerModel: ModelKey | undefined = keys.openai ? 'openai' : (keys.claude ? 'claude' : (keys.gemini ? 'gemini' : (keys.cohere ? 'cohere' : undefined)));
    if (!routerModel) {
      setRouterStats({ ...routerStats, isLoading: false, error: 'No keys available to route' });
      return;
    }

    const routerPrompt = `You are a Smart Router. Analyze the user prompt: "${question}".
Determine which AI model is BEST suited for it from these options: openai (logic, coding), claude (writing, nuance), gemini (creative, fast), cohere (summarization). 
Return exactly in this JSON format: {"model": "model_name", "reason": "short explanation"}`;

    setRouterStats(p => ({ ...p, deciding: true }));
    const decisionRes = await callModel(routerModel, routerPrompt, "You return valid JSON only.");

    let picked = 'openai';
    let reason = 'Default fallback';
    try {
      const cleanJson = decisionRes.content?.replace(/```json/g, '').replace(/```/g, '').trim();
      const json = JSON.parse(cleanJson || '{}');
      if (json.model && ['openai', 'claude', 'gemini', 'cohere'].includes(json.model.toLowerCase())) {
        picked = json.model.toLowerCase();
      }
      if (json.reason) reason = json.reason;
    } catch (e) { } // Silent fallback

    // If the picked model doesn't have a key, pick the router model
    if (!keys[picked as ModelKey]) {
      reason = `Originally picked ${picked}, but no API key was provided. Falling back to ${routerModel}.`;
      picked = routerModel;
    }

    setRouterStats(p => ({ ...p, deciding: false, modelPicked: picked, reason }));

    // Call the picked model
    const result = await callModel(picked as ModelKey, question);
    setRouterStats(p => ({
      ...p,
      isLoading: false,
      content: result.content || '',
      error: result.error || ''
    }));
  };

  const runDebate = async () => {
    setDebateLog([]);

    // Need at least 2 keys
    const available = Object.entries(keys).filter(([_, k]) => k.length > 0).map(([m]) => m);
    if (available.length < 2) {
      setDebateLog([{ model: 'System', role: 'Error', content: 'Debate Mode requires at least 2 valid API keys.' }]);
      return;
    }

    const m1 = available[0] as ModelKey;
    const m2 = available[1] as ModelKey;

    // Round 1 - M1 Opening
    setDebateLog([{ model: m1, role: 'Opening Argument', content: '', isLoading: true }]);
    const res1 = await callModel(m1, question, "You are a debater. Provide a strong opening argument for the user's prompt.");
    const r1c = res1.content || res1.error;
    setDebateLog([{ model: m1, role: 'Opening Argument', content: r1c }]);

    if (res1.error) return; // Wait

    // Round 2 - M2 Counter
    setDebateLog(prev => [...prev, { model: m2, role: 'Counter Argument', content: '', isLoading: true }]);
    const counterPrompt = `User prompt: ${question}. The opponent argued: "${r1c}". Provide a sharp counter-argument.`;
    const res2 = await callModel(m2, counterPrompt, "You are a debater focusing on logic and counter-arguments.");
    const r2c = res2.content || res2.error;
    setDebateLog(prev => {
      const newLog = [...prev];
      newLog[1] = { model: m2, role: 'Counter Argument', content: r2c };
      return newLog;
    });

    if (res2.error) return;

    // Round 3 - M1 Rebuttal
    setDebateLog(prev => [...prev, { model: m1, role: 'Final Rebuttal', content: '', isLoading: true }]);
    const rebuttalPrompt = `User prompt: ${question}. The opponent countered: "${r2c}". Provide a compelling final rebuttal.`;
    const res3 = await callModel(m1, rebuttalPrompt, "You are a debater closing the case definitively.");
    const r3c = res3.content || res3.error;
    setDebateLog(prev => {
      const newLog = [...prev];
      newLog[2] = { model: m1, role: 'Final Rebuttal', content: r3c };
      return newLog;
    });
  };

  const handleAskAll = async () => {
    if (!question.trim()) return;
    setIsAsking(true);
    if (mode === 'compare') await runCompare();
    else if (mode === 'aggregator') await runAggregator();
    else if (mode === 'router') await runRouter();
    else if (mode === 'debate') await runDebate();
    setIsAsking(false);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] relative overflow-hidden">
      {/* Background Effects */}
      <div className="fixed top-[10%] left-[-10%] w-[600px] h-[600px] bg-violet-600/15 blur-[150px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-fuchsia-600/15 blur-[150px] rounded-full pointer-events-none" />

      {/* Navbar */}
      <Navbar />

      <main className="pt-32 pb-10 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto space-y-16 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center text-center space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(139,92,246,0.1)] backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Omni-Model Platform</span>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-[1.1]">
            Universal <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 via-fuchsia-500 to-rose-500">Intelligence</span>
          </h1>
          <p className="max-w-2xl text-slate-400 text-lg sm:text-xl leading-relaxed">
            Compare, Synthesize, Debate, and Route inputs to the world's most powerful language models in a highly optimized sandbox.
          </p>
        </motion.div>

        {/* Inputs Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start max-w-7xl mx-auto">
          <ApiKeyConfig keys={keys} setKeys={setKeys} />
          <div className="space-y-6">
            <ModeSelector mode={mode} setMode={setMode} />
            <QuestionInput
              question={question}
              setQuestion={setQuestion}
              onAskAll={handleAskAll}
              isAsking={isAsking}
            />
          </div>
        </div>

        {/* Dynamic Content based on Mode */}
        <div className="pt-10 max-w-7xl mx-auto">
          {mode === 'compare' && (
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Bot className="w-6 h-6 text-violet-500" />
                <h2 className="text-2xl font-bold text-slate-100">Battle of the Models (Scored by Engine)</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                <ModelResponse modelName="OpenAI GPT-4o" color="bg-emerald-500" {...responses.openai} />
                <ModelResponse modelName="Claude 3.5 Sonnet" color="bg-orange-500" {...responses.claude} />
                <ModelResponse modelName="Gemini 2.5 Flash" color="bg-blue-500" {...responses.gemini} />
                <ModelResponse modelName="Cohere Command R+" color="bg-slate-300" {...responses.cohere} />
              </div>
            </div>
          )}

          {mode === 'aggregator' && (
            <div className="space-y-6 max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-6">
                <Layers className="w-6 h-6 text-fuchsia-500" />
                <h2 className="text-2xl font-bold text-slate-100">Smart Aggregator</h2>
              </div>

              {aggregatorStats.isLoading || aggregatorStats.content ? (
                <div className="glass-card p-8 border-fuchsia-500/20 shadow-[0_0_30px_rgba(217,70,239,0.1)] relative overflow-hidden">
                  {aggregatorStats.synthesizing && (
                    <div className="absolute top-0 left-0 w-full h-1 bg-fuchsia-500/20">
                      <div className="h-full bg-fuchsia-500 w-1/3 animate-pulse absolute" style={{ animationDuration: '2s', animationIterationCount: 'infinite' }} />
                    </div>
                  )}
                  <h3 className="text-fuchsia-400 font-bold uppercase tracking-widest text-xs mb-4">Ultimate Synthesis</h3>
                  {aggregatorStats.isLoading ? (
                    <div className="flex flex-col items-center justify-center py-20 space-y-4">
                      <div className="w-12 h-12 border-4 border-fuchsia-500/20 border-t-fuchsia-500 rounded-full animate-spin" />
                      <p className="text-fuchsia-300/80 font-mono tracking-widest text-sm animate-pulse">
                        {aggregatorStats.synthesizing ? "Cross-referencing logic..." : "Consulting all Oracles..."}
                      </p>
                    </div>
                  ) : aggregatorStats.error ? (
                    <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400">
                      <p>Error: {aggregatorStats.error}</p>
                    </div>
                  ) : (
                    <div className="prose prose-invert prose-fuchsia max-w-none">
                      <p className="leading-relaxed text-slate-200 text-lg whitespace-pre-wrap">{aggregatorStats.content}</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex justify-center py-20 opacity-30">
                  <p>Click to aggregate intelligence from all active models...</p>
                </div>
              )}
            </div>
          )}

          {mode === 'router' && (
            <div className="space-y-6 max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-6">
                <Zap className="w-6 h-6 text-yellow-500" />
                <h2 className="text-2xl font-bold text-slate-100">Smart Router</h2>
              </div>

              {routerStats.isLoading || routerStats.content ? (
                <div className="glass-card p-8 border-yellow-500/20">
                  {routerStats.deciding ? (
                    <div className="flex flex-col items-center justify-center py-10 space-y-4">
                      <Zap className="w-10 h-10 text-yellow-500 animate-pulse" />
                      <p className="text-yellow-400 font-mono text-sm">Evaluating optimal model for this task...</p>
                    </div>
                  ) : (
                    <>
                      <div className="mb-6 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                        <h3 className="text-yellow-400 font-bold text-lg capitalize mb-1">Routed to: {routerStats.modelPicked}</h3>
                        <p className="text-yellow-500/70 text-sm">{routerStats.reason}</p>
                      </div>
                      {routerStats.isLoading ? (
                        <div className="w-8 h-8 mx-auto border-4 border-white/10 border-t-yellow-500 rounded-full animate-spin my-10" />
                      ) : routerStats.error ? (
                        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 mt-4">
                          <p>Error: {routerStats.error}</p>
                        </div>
                      ) : (
                        <div className="prose prose-invert max-w-none">
                          <p className="text-slate-200 leading-relaxed text-lg whitespace-pre-wrap">{routerStats.content}</p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              ) : (
                <div className="text-center py-20 opacity-30 text-slate-400">
                  Let the engine pick the absolute best tool for your prompt.
                </div>
              )}
            </div>
          )}

          {mode === 'debate' && (
            <div className="space-y-6 max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-6">
                <MessageSquare className="w-6 h-6 text-rose-500" />
                <h2 className="text-2xl font-bold text-slate-100">AI Debate Chamber</h2>
              </div>

              <div className="space-y-4">
                {debateLog.length === 0 && !isAsking && (
                  <div className="text-center py-20 opacity-30 text-slate-400">
                    Requires at least 2 active keys. Two AI titans will enter...
                  </div>
                )}
                {debateLog.map((log, i) => (
                  <div key={i} className={cn(
                    "glass-card p-6 border-l-4 transition-all",
                    i % 2 === 0 ? "border-l-blue-500 bg-blue-500/5 ml-0 mr-12" : "border-l-rose-500 bg-rose-500/5 ml-12 mr-0"
                  )}>
                    <div className="flex items-center gap-2 mb-3">
                      <h3 className={cn("font-bold uppercase text-xs tracking-widest", i % 2 === 0 ? "text-blue-400" : "text-rose-400")}>
                        {log.model} <span className="text-slate-500 opacity-50">&middot; {log.role}</span>
                      </h3>
                    </div>
                    {log.isLoading ? (
                      <div className="flex items-center gap-2 text-slate-500 text-sm animate-pulse">
                        <div className="w-4 h-4 rounded-full border-2 border-slate-500 border-t-transparent animate-spin" />
                        <span>Typing argument...</span>
                      </div>
                    ) : (
                      <div className="prose prose-invert prose-sm max-w-none text-slate-200">
                        <p className="leading-relaxed">{log.content}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="pt-20 pb-10 border-t border-white/5 flex flex-col items-center justify-center space-y-6">
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-500 hover:text-slate-300 transition-colors">Documentation</a>
            <a href="#" className="text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1">
              <Github className="w-4 h-4" /> GitHub
            </a>
          </div>
          <p className="text-slate-600 text-sm flex items-center gap-2">
            Advanced Intelligence Platform <ExternalLink className="w-3 h-3" />
          </p>
        </footer>
      </main>
    </div>
  );
}
