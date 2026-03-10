import React from 'react';
import { User, Mail, Shield, CreditCard, Bell, ExternalLink } from 'lucide-react';

export const Settings = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <section>
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <User className="text-indigo-400" size={24} />
          User Profile
        </h3>
        
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="p-8">
            <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-3xl font-bold shadow-lg shadow-indigo-500/20">
                AS
              </div>
              <div className="flex-1 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Full Name</label>
                    <p className="text-lg font-medium text-white">Abhishek Shukla</p>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Role</label>
                    <p className="text-lg font-medium text-white">Sales Lead</p>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Email Address</label>
                    <div className="flex items-center gap-2 text-lg font-medium text-white">
                      <Mail size={18} className="text-slate-400" />
                      abhishek.shukla@email.com
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Department</label>
                    <p className="text-lg font-medium text-white">Sales & Growth</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <div className="flex items-center gap-3 text-white font-bold">
            <Shield size={20} className="text-emerald-400" />
            Security Settings
          </div>
          <p className="text-sm text-slate-400">Manage your password and security preferences to keep your account safe.</p>
          <button className="text-sm text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1">
            Configure Security <ExternalLink size={14} />
          </button>
        </section>

        <section className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <div className="flex items-center gap-3 text-white font-bold">
            <Bell size={20} className="text-amber-400" />
            Notifications
          </div>
          <p className="text-sm text-slate-400">Choose how and when you want to be notified about lead activities.</p>
          <button className="text-sm text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1">
            Manage Notifications <ExternalLink size={14} />
          </button>
        </section>
      </div>

      <section className="pt-8 border-t border-slate-800">
        <div className="bg-indigo-600/10 border border-indigo-600/20 p-6 rounded-2xl">
          <h4 className="text-sm font-bold text-indigo-400 uppercase tracking-widest mb-4">Project Information</h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400">Created by:</span>
              <span className="text-white font-medium">Abhishek Shukla</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400">Role:</span>
              <span className="text-white font-medium">AI Product Developer</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400">Project:</span>
              <span className="text-white font-medium">DealPilot AI – Intelligent CRM System</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
