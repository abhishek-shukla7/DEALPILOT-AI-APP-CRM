import React, { useState } from 'react';
import { Zap, ShieldAlert, Target, Users, MessageSquare, ChevronDown, ChevronUp, Sparkles, TrendingUp } from 'lucide-react';
import { Lead } from '../types/crm';
import { clsx } from 'clsx';
import { aiService } from '../services/ai.service';

interface DealStrategyAssistantProps {
  lead: Lead;
  onUpdate: (updatedLead: Lead) => void;
}

export const DealStrategyAssistant = ({ lead, onUpdate }: DealStrategyAssistantProps) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [expandedObjection, setExpandedObjection] = useState<number | null>(null);

  const generateStrategy = async () => {
    setIsGenerating(true);
    try {
      const strategy = await aiService.generateDealStrategy(lead);
      onUpdate({
        ...lead,
        aiInsights: {
          ...lead.aiInsights,
          dealStrategy: strategy
        }
      });
    } catch (error) {
      console.error('Failed to generate strategy', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const strategy = lead.aiInsights?.dealStrategy;

  if (!strategy && !isGenerating) {
    return (
      <div className="bg-indigo-600/5 border border-indigo-500/20 rounded-2xl p-8 text-center">
        <div className="w-16 h-16 bg-indigo-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Zap className="text-indigo-500" size={32} />
        </div>
        <h3 className="text-lg font-bold text-white mb-2">AI Deal Strategy Assistant</h3>
        <p className="text-slate-400 text-sm mb-6">Analyze this lead to get personalized closing strategies, competitor insights, and objection handling responses.</p>
        <button 
          onClick={generateStrategy}
          disabled={isGenerating}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-indigo-600/20 transition-all flex items-center gap-2 mx-auto"
        >
          <Sparkles size={18} />
          Generate Deal Strategy
        </button>
      </div>
    );
  }

  if (isGenerating) {
    return (
      <div className="bg-indigo-600/5 border border-indigo-500/20 rounded-2xl p-12 text-center animate-pulse">
        <Sparkles className="text-indigo-500 mx-auto mb-4 animate-bounce" size={40} />
        <h3 className="text-lg font-bold text-white mb-2">Analyzing Deal Potential...</h3>
        <p className="text-slate-400 text-sm">Our AI is crunching industry data and lead behavior to build your winning strategy.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* AI Summary Card - This should be at the top of the details page ideally, but we'll include it here as well or as a specific section */}
      <div className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-indigo-500/30 rounded-2xl p-5 shadow-xl shadow-indigo-500/5">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="text-indigo-400" size={18} />
          <h3 className="font-bold text-indigo-300 text-xs uppercase tracking-wider">AI Strategy Summary</h3>
        </div>
        <p className="text-sm text-white font-medium leading-relaxed italic">
          "{strategy?.summary}"
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Deal Strategy Panel */}
        <div className="bg-slate-800/40 border border-slate-700 rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-slate-700 bg-slate-800/60 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp size={18} className="text-emerald-500" />
              <h3 className="font-bold text-sm text-white">Deal Strategy</h3>
            </div>
            <div className="flex items-center gap-2 bg-emerald-500/10 px-2 py-1 rounded-lg">
              <span className="text-[10px] font-bold text-emerald-500 uppercase">Closing Prob.</span>
              <span className="text-sm font-bold text-white">{strategy?.closingProbability}%</span>
            </div>
          </div>
          <div className="p-5 space-y-4">
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Communication Strategy</p>
              <div className="flex items-center gap-2">
                <span className={clsx(
                  "px-3 py-1 rounded-full text-xs font-bold capitalize",
                  strategy?.communicationStrategy === 'consultative' ? "bg-blue-500/20 text-blue-400" :
                  strategy?.communicationStrategy === 'demo-focused' ? "bg-purple-500/20 text-purple-400" :
                  "bg-amber-500/20 text-amber-400"
                )}>
                  {strategy?.communicationStrategy}
                </span>
                <p className="text-xs text-slate-400 italic">Recommended approach</p>
              </div>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Key Industry Pain Points</p>
              <div className="flex flex-wrap gap-2">
                {strategy?.industryPainPoints.map((point, i) => (
                  <span key={i} className="bg-slate-700/50 text-slate-300 px-2.5 py-1 rounded-lg text-xs font-medium border border-slate-700">
                    {point}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Competitor Insights */}
        <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Users size={18} className="text-indigo-400" />
            <h3 className="font-bold text-sm text-white">Competitor Insight</h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed bg-slate-900/40 p-4 rounded-xl border border-slate-800/50">
            {strategy?.competitorInsights}
          </p>
        </div>

        {/* Objection Handling */}
        <div className="bg-slate-800/40 border border-slate-700 rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-slate-700 bg-slate-800/60 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldAlert size={18} className="text-rose-500" />
              <h3 className="font-bold text-sm text-white">Objection Handling</h3>
            </div>
            <span className="text-[10px] font-bold text-slate-500 uppercase">Possible Client Objections</span>
          </div>
          <div className="divide-y divide-slate-700/50">
            {strategy?.objections.map((obj, i) => (
              <div key={i} className="transition-all">
                <button 
                  onClick={() => setExpandedObjection(expandedObjection === i ? null : i)}
                  className="w-full text-left p-4 hover:bg-slate-700/30 flex items-center justify-between transition-colors"
                >
                  <p className="text-sm font-semibold text-white pr-4">{obj.objection}</p>
                  {expandedObjection === i ? <ChevronUp size={16} className="text-slate-500" /> : <ChevronDown size={16} className="text-slate-500" />}
                </button>
                {expandedObjection === i && (
                  <div className="px-4 pb-4 animate-in slide-in-from-top-2 duration-200">
                    <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                      <p className="text-[10px] font-bold text-emerald-500 uppercase mb-2">Recommended Response</p>
                      <p className="text-sm text-slate-300 leading-relaxed italic">
                        "{obj.response}"
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Closing Strategy */}
        <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Target size={18} className="text-indigo-400" />
            <h3 className="font-bold text-sm text-white">Closing Strategy</h3>
          </div>
          <div className="p-4 bg-indigo-600/10 border border-indigo-500/20 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <MessageSquare size={16} className="text-indigo-400" />
              <p className="text-sm font-bold text-white">Recommended Approach</p>
            </div>
            <p className="text-sm text-slate-300">{strategy?.closingApproach}</p>
          </div>
          <div className="mt-4 flex gap-2">
            <button 
               onClick={generateStrategy}
               className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 uppercase transition-colors"
            >
              Refresh Strategy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
