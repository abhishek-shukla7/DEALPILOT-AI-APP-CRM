import React, { useState } from 'react';
import { Sparkles, TrendingUp, MessageSquare, ChevronDown, ChevronUp, Zap, Send, Bot, User, Target, ShieldAlert } from 'lucide-react';
import { Lead } from '../types/crm';
import { aiService } from '../services/ai.service';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { clsx } from 'clsx';

interface AIDealCoachProps {
  lead: Lead;
  onUpdate: (updatedLead: Lead) => void;
}

export const AIDealCoach = ({ lead, onUpdate }: AIDealCoachProps) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [expandedObjection, setExpandedObjection] = useState<number | null>(null);
  const [input, setInput] = useState('');

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: `${import.meta.env.VITE_API_BASE_URL}/ai/chat`
    })
  });

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && status === 'ready') {
      sendMessage({ 
        text: input,
      }, {
        body: {
          leadContext: lead
        }
      });
      setInput('');
    }
  };

  const getMessageText = (message: any): string => {
    let fullText = message.content || '';
    const parts = message.parts || [];
    if (parts.length > 0) {
      fullText = parts
        .filter((part: any) => part.type === 'text')
        .map((part: any) => part.text)
        .join('');
    }
    return fullText;
  };

  const analyzeLead = async () => {
    setIsAnalyzing(true);
    try {
      const advice = await aiService.generateDealCoach(lead);
      onUpdate({
        ...lead,
        aiInsights: {
          ...lead.aiInsights,
          dealCoach: advice
        }
      });
    } catch (error) {
      console.error('Deal coach analysis failed', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const advice = lead.aiInsights?.dealCoach;

  if (!advice && !isAnalyzing && !showChat) {
    return (
      <div className="bg-indigo-600/5 border border-indigo-500/20 rounded-2xl p-8 text-center">
        <div className="w-16 h-16 bg-indigo-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Bot className="text-indigo-500" size={32} />
        </div>
        <h3 className="text-lg font-bold text-white mb-2">AI Deal Coach</h3>
        <p className="text-slate-400 text-sm mb-6">Your real-time sales advisor. Get recommendations and ask questions about how to close this deal.</p>
        <div className="flex flex-col gap-3">
          <button 
            onClick={analyzeLead}
            disabled={isAnalyzing}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles size={18} />
            Analyze Lead for Coaching
          </button>
          <button 
            onClick={() => setShowChat(true)}
            className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
          >
            <MessageSquare size={18} />
            Ask AI About This Lead
          </button>
        </div>
      </div>
    );
  }

  if (isAnalyzing) {
    return (
      <div className="bg-indigo-600/5 border border-indigo-500/20 rounded-2xl p-12 text-center animate-pulse">
        <Sparkles className="text-indigo-500 mx-auto mb-4 animate-bounce" size={40} />
        <h3 className="text-lg font-bold text-white mb-2">Coaching in Progress...</h3>
        <p className="text-slate-400 text-sm">Evaluating company data, deal value, and pipeline stage to build your coaching plan.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {!showChat ? (
        <>
          <div className="grid grid-cols-1 gap-6">
            {/* Recommended Next Action */}
            <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-2xl p-5 shadow-xl shadow-indigo-500/5">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="text-indigo-400" size={18} />
                <h3 className="font-bold text-indigo-300 text-xs uppercase tracking-wider">Recommended Next Action</h3>
              </div>
              <p className="text-lg font-bold text-white capitalize">{advice?.recommendedNextAction}</p>
              <p className="text-sm text-slate-400 mt-2">Based on current pipeline stage: <span className="text-indigo-400 font-medium">{lead.stage}</span></p>
            </div>

            {/* Success Probability */}
            <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <TrendingUp size={18} className="text-emerald-500" />
                  <h3 className="font-bold text-sm text-white">Deal Success Probability</h3>
                </div>
                <span className="text-2xl font-bold text-white">{advice?.successProbability}%</span>
              </div>
              <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-500 h-full transition-all duration-1000" 
                  style={{ width: `${advice?.successProbability}%` }}
                ></div>
              </div>
            </div>

            {/* Talking Points */}
            <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Target size={18} className="text-indigo-400" />
                <h3 className="font-bold text-sm text-white">Suggested Talking Points</h3>
              </div>
              <ul className="space-y-3">
                {advice?.talkingPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <div className="w-5 h-5 bg-indigo-500/20 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
                    </div>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            {/* Objection Handling */}
            <div className="bg-slate-800/40 border border-slate-700 rounded-2xl overflow-hidden">
              <div className="p-4 border-b border-slate-700 bg-slate-800/60 flex items-center gap-2">
                <ShieldAlert size={18} className="text-rose-500" />
                <h3 className="font-bold text-sm text-white">Objection Handling</h3>
              </div>
              <div className="divide-y divide-slate-700/50">
                {advice?.objections.map((obj, i) => (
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
          </div>

          <div className="flex flex-col gap-3">
            <button 
              onClick={() => setShowChat(true)}
              className="w-full bg-slate-800 hover:bg-slate-700 text-white px-6 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 border border-slate-700"
            >
              <MessageSquare size={18} />
              Ask AI About This Lead
            </button>
            <button 
              onClick={analyzeLead}
              className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 uppercase transition-colors text-center"
            >
              Refresh Coaching Advice
            </button>
          </div>
        </>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl flex flex-col h-[500px] overflow-hidden shadow-2xl">
          <div className="p-4 border-b border-slate-800 bg-slate-800/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="text-indigo-500" size={18} />
              <h3 className="font-bold text-sm text-white">AI Deal Advisor</h3>
            </div>
            <button 
              onClick={() => setShowChat(false)}
              className="text-xs font-bold text-slate-500 hover:text-white uppercase"
            >
              Back to Coach
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {messages.length === 0 && (
              <div className="text-center py-10 px-6">
                <Bot className="text-slate-700 mx-auto mb-3" size={40} />
                <p className="text-sm text-slate-500 italic">"How can I help you close this deal with {lead.company} today?"</p>
                <div className="mt-6 flex flex-wrap gap-2 justify-center">
                  {[
                    "How should I approach this client?",
                    "What should I say in the next meeting?",
                    "What strategy can close this deal faster?"
                  ].map((q) => (
                    <button 
                      key={q}
                      onClick={() => {
                        sendMessage({ text: q }, { body: { leadContext: lead } });
                      }}
                      className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-full transition-all border border-slate-700"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            {messages.map((m) => (
              <div key={m.id} className={clsx(
                "flex gap-3 max-w-[90%]",
                m.role === 'user' ? "ml-auto flex-row-reverse" : ""
              )}>
                <div className={clsx(
                  "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                  m.role === 'user' ? "bg-indigo-600" : "bg-slate-800"
                )}>
                  {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div className={clsx(
                  "p-3 rounded-2xl text-sm leading-relaxed",
                  m.role === 'user' ? "bg-indigo-600 text-white rounded-tr-none" : "bg-slate-800/80 text-slate-200 rounded-tl-none border border-slate-700/50"
                )}>
                  {getMessageText(m)}
                </div>
              </div>
            ))}
            {(status === 'submitted' || status === 'streaming') && (
              <div className="flex gap-3 animate-pulse">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center">
                  <Bot size={16} />
                </div>
                <div className="p-3 bg-slate-800/80 rounded-2xl rounded-tl-none border border-slate-700/50">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <form onSubmit={handleChatSubmit} className="p-4 border-t border-slate-800 bg-slate-800/30">
            <div className="relative">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask advice about this deal..."
                className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 pl-4 pr-12 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
              />
              <button 
                type="submit"
                disabled={!input.trim() || status !== 'ready'}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:bg-slate-700 transition-all"
              >
                <Send size={16} />
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};