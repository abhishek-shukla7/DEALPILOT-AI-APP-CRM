import React, { useState } from 'react';
import { X, User, Building, Mail, Phone, DollarSign, Globe, Target, Brain } from 'lucide-react';
import { leadService } from '../services/lead.service';
import { PipelineStage } from '../types/crm';

interface NewLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLeadAdded: () => void;
}

export const NewLeadModal = ({ isOpen, onClose, onLeadAdded }: NewLeadModalProps) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    industry: '',
    dealValue: 0,
    source: 'Website',
    stage: 'New Lead' as PipelineStage
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await leadService.addLead(formData);
      onLeadAdded();
      onClose();
    } catch (error) {
      console.error('Failed to add lead', error);
    } finally {
      setLoading(false);
    }
  };

  const InputField = ({ label, icon: Icon, ...props }: any) => (
    <div className="space-y-1.5">
      <label className="text-xs font-bold text-slate-500 uppercase px-1">{label}</label>
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
        <input 
          {...props}
          className="w-full bg-slate-800 border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
          required
        />
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden">
        <div className="p-8 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <Brain className="text-white" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Add New Lead</h2>
              <p className="text-sm text-slate-500">AI Copilot will analyze lead quality instantly.</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField 
              label="Contact Name" 
              icon={User} 
              placeholder="e.g. Jane Smith"
              value={formData.name}
              onChange={(e: any) => setFormData({...formData, name: e.target.value})}
            />
            <InputField 
              label="Company Name" 
              icon={Building} 
              placeholder="e.g. Acme Corp"
              value={formData.company}
              onChange={(e: any) => setFormData({...formData, company: e.target.value})}
            />
            <InputField 
              label="Email Address" 
              icon={Mail} 
              type="email"
              placeholder="jane@acme.com"
              value={formData.email}
              onChange={(e: any) => setFormData({...formData, email: e.target.value})}
            />
            <InputField 
              label="Phone Number" 
              icon={Phone} 
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={(e: any) => setFormData({...formData, phone: e.target.value})}
            />
            <InputField 
              label="Industry" 
              icon={Globe} 
              placeholder="e.g. Technology"
              value={formData.industry}
              onChange={(e: any) => setFormData({...formData, industry: e.target.value})}
            />
            <InputField 
              label="Deal Value ($)" 
              icon={DollarSign} 
              type="number"
              placeholder="5000"
              value={formData.dealValue || ''}
              onChange={(e: any) => setFormData({...formData, dealValue: Number(e.target.value)})}
            />
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase px-1">Lead Source</label>
              <div className="relative">
                <Target className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <select 
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 appearance-none"
                  value={formData.source}
                  onChange={(e) => setFormData({...formData, source: e.target.value})}
                >
                  <option>Website</option>
                  <option>Referral</option>
                  <option>LinkedIn</option>
                  <option>Cold Outreach</option>
                  <option>Event</option>
                </select>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-800 flex gap-4">
            <button 
              type="button" 
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-slate-700 text-slate-300 font-bold rounded-xl hover:bg-slate-800 transition-all"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={loading}
              className="flex-[2] px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Analyzing Lead...
                </>
              ) : (
                <>Add Lead & Analyze</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
