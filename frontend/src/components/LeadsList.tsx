import React, { useEffect, useState } from 'react';
import { Search, Filter, MoreVertical, Download, Plus, Mail, Phone, Building2, Star, Zap, ExternalLink, BrainCircuit, Sparkles, MoreHorizontal } from 'lucide-react';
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

export const LeadsList = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  useEffect(() => {
    leadService.getLeads().then(setLeads);
  }, []);

  const moveLead = async (leadId: string, newStage: PipelineStage) => {
    const updatedLead = await leadService.updateLeadStage(leadId, newStage);
    setLeads(leads.map(l => l.id === leadId ? updatedLead : l));
    if (selectedLead?.id === leadId) setSelectedLead(updatedLead);
  };

  const filteredLeads = leads.filter(l => 
    l.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.industry.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="p-6 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search leads, companies, industries..." 
              className="w-full bg-slate-800 border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 text-slate-300 hover:text-white rounded-xl text-sm font-medium border border-slate-700 transition-all">
              <Filter size={16} />
              Filters
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 text-slate-300 hover:text-white rounded-xl text-sm font-medium border border-slate-700 transition-all">
              <Download size={16} />
              Export
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white hover:bg-indigo-700 rounded-xl text-sm font-medium shadow-lg shadow-indigo-600/20 transition-all">
              <Plus size={16} />
              Add Lead
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-800/30">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Lead</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Company</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Stage</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Deal Value</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredLeads.map(lead => (
                <tr 
                  key={lead.id} 
                  onClick={() => setSelectedLead(lead)}
                  className="hover:bg-slate-800/50 transition-colors group cursor-pointer"
                >
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-slate-300">
                        {lead.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-white group-hover:text-indigo-400 transition-colors">{lead.name}</p>
                        <p className="text-xs text-slate-500">{lead.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <Building2 size={16} className="text-slate-500" />
                      <div>
                        <p className="text-sm font-medium text-white">{lead.company}</p>
                        <p className="text-[10px] text-slate-500">{lead.industry}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={clsx(
                      "text-[10px] font-bold px-3 py-1 rounded-full uppercase",
                      lead.status === 'Hot' ? "bg-rose-500/10 text-rose-500" :
                      lead.status === 'Warm' ? "bg-amber-500/10 text-amber-500" :
                      "bg-slate-500/10 text-slate-500"
                    )}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
                      <span className="text-sm text-slate-300 font-medium">{lead.stage}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-sm font-bold text-white">${lead.dealValue.toLocaleString()}</p>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={(e) => { e.stopPropagation(); }}
                        className="p-2 text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-all"
                      >
                        <Mail size={18} />
                      </button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); }}
                        className="p-2 text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-all"
                      >
                        <Phone size={18} />
                      </button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); }}
                        className="p-2 text-slate-500 hover:text-white rounded-lg transition-all"
                      >
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredLeads.length === 0 && (
            <div className="p-20 text-center">
              <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search size={32} className="text-slate-600" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">No leads found</h3>
              <p className="text-slate-500 max-w-xs mx-auto">We couldn't find any leads matching your search criteria. Try a different search term.</p>
            </div>
          )}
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