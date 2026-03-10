import React, { useEffect, useState } from 'react';
import { MoreHorizontal, Plus, Star, Zap, Info, Mail, Phone, ExternalLink, BrainCircuit, Sparkles } from 'lucide-react';
import { leadService } from '../services/lead.service';
import { Lead, PipelineStage } from '../types/crm';
import { DealStrategyAssistant } from './DealStrategyAssistant';
import { AIDealCoach } from './AIDealCoach';
import { clsx } from 'clsx';

const STAGES: PipelineStage[] = [
  'New Lead',
  'Contacted',
  'Qualified',
  'Meeting Scheduled',
  'Proposal Sent',
  'Closed'
];

interface LeadCardProps {
  lead: Lead;
  onSelect: (lead: Lead) => void;
}

const LeadCard = ({ lead, onSelect }: LeadCardProps) => (
  <div 
    onClick={() => onSelect(lead)}
    className="bg-slate-900 border border-slate-800 p-4 rounded-xl hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/5 transition-all cursor-pointer group"
  >
    <div className="flex justify-between items-start mb-3">
      <span className={clsx(
        "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border",
        lead.status === 'Hot' ? "bg-rose-500/10 text-rose-500 border-rose-500/20" :
        lead.status === 'Warm' ? "bg-amber-500/10 text-amber-500 border-amber-500/20" :
        "bg-slate-500/10 text-slate-500 border-slate-500/20"
      )}>
        {lead.status}
      </span>
      <span className="text-[10px] font-bold text-slate-500">{lead.probability}% Prob.</span>
    </div>
    
    <h4 className="font-semibold text-white mb-1 group-hover:text-indigo-400 transition-colors">{lead.name}</h4>
    <p className="text-xs text-slate-500 mb-4">{lead.company}</p>
    
    <div className="flex items-center justify-between mt-auto">
      <p className="text-sm font-bold text-white">${lead.dealValue.toLocaleString()}</p>
      <div className="flex -space-x-2">
        <div className="w-6 h-6 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-[10px] font-bold">
          {lead.name.charAt(0)}
        </div>
      </div>
    </div>
    
    {lead.suggestedNextAction && (
      <div className="mt-4 pt-3 border-t border-slate-800/50 flex items-center gap-2">
        <Zap size={14} className="text-indigo-500 shrink-0" />
        <p className="text-[10px] font-medium text-slate-400 truncate">{lead.suggestedNextAction}</p>
      </div>
    )}
  </div>
);

export const Pipeline = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  useEffect(() => {
    leadService.getLeads().then(setLeads);
  }, []);

  const moveLead = async (leadId: string, newStage: PipelineStage) => {
    const updatedLead = await leadService.updateLeadStage(leadId, newStage);
    setLeads(leads.map(l => l.id === leadId ? updatedLead : l));
    if (selectedLead?.id === leadId) setSelectedLead(updatedLead);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-1">
            <button className="px-4 py-1.5 text-sm font-medium bg-slate-800 text-white rounded-md shadow-sm">Kanban</button>
            <button className="px-4 py-1.5 text-sm font-medium text-slate-500 hover:text-white transition-colors">List</button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm text-slate-500 font-medium">
            Total Pipeline: <span className="text-white font-bold">${leads.reduce((a, b) => a + b.dealValue, 0).toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto pb-4 custom-scrollbar">
        <div className="flex gap-6 h-full min-w-max">
          {STAGES.map(stage => {
            const stageLeads = leads.filter(l => l.stage === stage);
            return (
              <div key={stage} className="w-80 flex flex-col h-full bg-slate-900/30 rounded-2xl border border-slate-800/50 p-4">
                <div className="flex items-center justify-between mb-4 px-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-white">{stage}</h3>
                    <span className="bg-slate-800 text-slate-400 text-[10px] px-2 py-0.5 rounded-full font-bold">
                      {stageLeads.length}
                    </span>
                  </div>
                  <button className="text-slate-500 hover:text-white p-1">
                    <MoreHorizontal size={16} />
                  </button>
                </div>
                
                <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
                  {stageLeads.map(lead => (
                    <LeadCard key={lead.id} lead={lead} onSelect={setSelectedLead} />
                  ))}
                  <button className="w-full py-3 border-2 border-dashed border-slate-800 rounded-xl text-slate-500 hover:text-white hover:border-slate-700 hover:bg-slate-800/30 transition-all flex items-center justify-center gap-2 text-sm font-medium">
                    <Plus size={16} />
                    Add Lead
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lead Detail Drawer (Overlay) */}
      {selectedLead && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedLead(null)}></div>
          <div className="relative w-full max-w-xl bg-slate-900 h-full border-l border-slate-800 shadow-2xl animate-in slide-in-from-right duration-300 overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-xl font-bold shadow-lg shadow-indigo-600/20">
                    {selectedLead.name.charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{selectedLead.name}</h2>
                    <p className="text-slate-400 font-medium">{selectedLead.company}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedLead(null)}
                  className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors"
                >
                  <MoreHorizontal size={20} />
                </button>
              </div>

              {/* AI Summary Card at the top */}
              {selectedLead.aiInsights?.dealStrategy?.summary && (
                <div className="mb-8 p-4 bg-indigo-600/10 border border-indigo-500/20 rounded-xl flex items-start gap-3">
                  <Sparkles size={18} className="text-indigo-400 mt-1 shrink-0" />
                  <p className="text-sm font-medium text-slate-200 italic">
                    {selectedLead.aiInsights.dealStrategy.summary}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-800">
                  <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Deal Value</p>
                  <p className="text-lg font-bold text-white">${selectedLead.dealValue.toLocaleString()}</p>
                </div>
                <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-800">
                  <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Lead Stage</p>
                  <select 
                    value={selectedLead.stage}
                    onChange={(e) => moveLead(selectedLead.id, e.target.value as PipelineStage)}
                    className="bg-transparent text-white font-bold text-sm w-full outline-none"
                  >
                    {STAGES.map(s => <option key={s} value={s} className="bg-slate-900">{s}</option>)}
                  </select>
                </div>
              </div>

              {/* AI Insights Panel */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="text-indigo-500" size={18} />
                  <h3 className="font-bold text-indigo-400">AI Copilot Insights</h3>
                </div>
                
                <div className="bg-indigo-600/5 border border-indigo-500/20 rounded-2xl p-6 space-y-6">
                  <div className="flex justify-between items-center pb-6 border-b border-indigo-500/10">
                    <div>
                      <p className="text-[10px] font-bold text-indigo-300 uppercase mb-1">Lead Quality</p>
                      <span className={clsx(
                        "text-xs font-bold px-3 py-1 rounded-full",
                        selectedLead.status === 'Hot' ? "bg-rose-500/20 text-rose-400" : "bg-amber-500/20 text-amber-400"
                      )}>
                        {selectedLead.status} Lead
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-indigo-300 uppercase mb-1">Conversion Prob.</p>
                      <p className="text-xl font-bold text-white">{selectedLead.probability}%</p>
                    </div>
                  </div>

                  {selectedLead.aiInsights?.companyBackground && (
                    <div>
                      <p className="text-[10px] font-bold text-indigo-300 uppercase mb-2">Company Background</p>
                      <p className="text-sm text-slate-300 leading-relaxed">{selectedLead.aiInsights.companyBackground}</p>
                    </div>
                  )}

                  {selectedLead.aiInsights?.talkingPoints && (
                    <div>
                      <p className="text-[10px] font-bold text-indigo-300 uppercase mb-2">Key Talking Points</p>
                      <ul className="space-y-2">
                        {selectedLead.aiInsights.talkingPoints.map((point, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                            <Star size={14} className="text-indigo-500 shrink-0 mt-0.5" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="pt-2">
                    <p className="text-[10px] font-bold text-indigo-300 uppercase mb-3">Suggested Next Action</p>
                    <div className="p-4 bg-indigo-600/20 rounded-xl border border-indigo-500/30 flex items-center justify-between">
                      <p className="text-sm font-semibold text-white">{selectedLead.suggestedNextAction}</p>
                      <button className="p-2 bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/40">
                        <Zap size={16} className="text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Deal Coach */}
              <div className="mb-12">
                <div className="flex items-center gap-2 mb-6">
                  <Sparkles className="text-indigo-500" size={20} />
                  <h3 className="font-bold text-lg text-white">AI Deal Coach</h3>
                </div>
                <AIDealCoach 
                  lead={selectedLead} 
                  onUpdate={(updatedLead) => {
                    setLeads(leads.map(l => l.id === updatedLead.id ? updatedLead : l));
                    setSelectedLead(updatedLead);
                  }} 
                />
              </div>

              {/* AI Deal Strategy Assistant */}
              <div className="mb-12">
                <div className="flex items-center gap-2 mb-6">
                  <BrainCircuit className="text-indigo-500" size={20} />
                  <h3 className="font-bold text-lg text-white">AI Deal Strategy Assistant</h3>
                </div>
                <DealStrategyAssistant 
                  lead={selectedLead} 
                  onUpdate={(updatedLead) => {
                    setLeads(leads.map(l => l.id === updatedLead.id ? updatedLead : l));
                    setSelectedLead(updatedLead);
                  }} 
                />
              </div>

              {/* Contact Info */}
              <div className="space-y-4">
                <h3 className="font-bold text-sm text-white px-1">Contact Information</h3>
                <div className="grid grid-cols-1 gap-3">
                  <div className="flex items-center gap-3 p-4 bg-slate-800/30 rounded-xl border border-slate-800 group hover:border-slate-700 transition-all">
                    <Mail size={18} className="text-slate-500" />
                    <div className="flex-1">
                      <p className="text-[10px] font-bold text-slate-500 uppercase">Email Address</p>
                      <p className="text-sm font-medium text-white">{selectedLead.email}</p>
                    </div>
                    <ExternalLink size={14} className="text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-slate-800/30 rounded-xl border border-slate-800 group hover:border-slate-700 transition-all">
                    <Phone size={18} className="text-slate-500" />
                    <div className="flex-1">
                      <p className="text-[10px] font-bold text-slate-500 uppercase">Phone Number</p>
                      <p className="text-sm font-medium text-white">{selectedLead.phone}</p>
                    </div>
                    <ExternalLink size={14} className="text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-12 flex gap-4">
                <button className="flex-1 bg-white text-slate-900 font-bold py-3 rounded-xl hover:bg-slate-200 transition-all">
                  Edit Details
                </button>
                <button 
                  onClick={async () => {
                    await leadService.deleteLead(selectedLead.id);
                    setLeads(leads.filter(l => l.id !== selectedLead.id));
                    setSelectedLead(null);
                  }}
                  className="px-6 border border-rose-500/50 text-rose-500 font-bold py-3 rounded-xl hover:bg-rose-500/10 transition-all"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
