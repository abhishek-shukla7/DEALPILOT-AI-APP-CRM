import React, { useEffect, useState } from 'react';
import { TrendingUp, Users, DollarSign, Target, ArrowUpRight, Mail, Calendar } from 'lucide-react';
import { leadService } from '../services/lead.service';
import { SalesAnalytics } from '../types/crm';

const StatCard = ({ title, value, icon: Icon, trend, prefix = "" }: any) => (
  <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-indigo-500/10 rounded-xl">
        <Icon className="text-indigo-500" size={24} />
      </div>
      {trend && (
        <span className="flex items-center text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">
          <ArrowUpRight size={14} className="mr-1" />
          {trend}
        </span>
      )}
    </div>
    <h3 className="text-slate-400 text-sm font-medium mb-1">{title}</h3>
    <p className="text-2xl font-bold text-white">{prefix}{value.toLocaleString()}</p>
  </div>
);

export const Dashboard = () => {
  const [analytics, setAnalytics] = useState<SalesAnalytics | null>(null);

  useEffect(() => {
    leadService.getAnalytics().then(setAnalytics);
  }, []);

  if (!analytics) return <div>Loading...</div>;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Active Leads" value={analytics.activeLeads} icon={Users} trend="+12%" />
        <StatCard title="Pipeline Value" value={analytics.totalDealValue} icon={DollarSign} prefix="$" trend="+8%" />
        <StatCard title="Conversion Rate" value={`${analytics.conversionRate.toFixed(1)}%`} icon={TrendingUp} trend="+2.4%" />
        <StatCard title="Predicted Closures" value={analytics.dealsLikelyToClose} icon={Target} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-semibold">AI Recommended Tasks</h3>
            <button className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors">View all</button>
          </div>
          <div className="space-y-4">
            {[
              { id: 1, title: 'Follow up with Sarah Jenkins', desc: 'Lead has been in "New Lead" for 2 days. 85% conversion probability.', icon: Mail, type: 'Email' },
              { id: 2, title: 'Prepare for Michael Chen meeting', desc: 'Meeting scheduled for tomorrow. Background brief generated.', icon: Calendar, type: 'Meeting' },
              { id: 3, title: 'Send proposal to HealthPulse', desc: 'Qualified stage complete. Industry pain points identified.', icon: Target, type: 'Action' }
            ].map(task => (
              <div key={task.id} className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-xl hover:bg-slate-800 transition-all cursor-pointer group">
                <div className="p-3 bg-slate-900 rounded-lg group-hover:bg-indigo-600 transition-colors">
                  <task.icon size={20} className="text-slate-400 group-hover:text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-white">{task.title}</p>
                  <p className="text-sm text-slate-400">{task.desc}</p>
                </div>
                <div className="text-xs font-semibold text-slate-500 bg-slate-900 px-3 py-1 rounded-full border border-slate-700">
                  {task.type}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-6">Top Lead Sources</h3>
          <div className="space-y-6">
            {analytics.bestPerformingSources.map((source, i) => (
              <div key={source.source}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-slate-400 font-medium">{source.source}</span>
                  <span className="text-sm font-bold">{source.count} leads</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full bg-indigo-500 rounded-full`} 
                    style={{ width: `${(source.count / analytics.activeLeads) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-10 p-4 bg-indigo-600/10 border border-indigo-500/20 rounded-xl">
            <h4 className="text-sm font-bold text-indigo-400 mb-2 flex items-center gap-2">
              <TrendingUp size={16} />
              AI Insight
            </h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Referrals are converting at a <span className="text-white font-medium">35% higher rate</span> than other channels. Consider expanding the referral program.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
