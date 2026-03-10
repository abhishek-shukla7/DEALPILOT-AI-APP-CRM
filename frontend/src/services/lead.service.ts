import { Lead, PipelineStage, SalesAnalytics } from '../types/crm';
import { api } from '../lib/api';

export const leadService = {
  getLeads: async (): Promise<Lead[]> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        const { MOCK_LEADS } = await import('../data/mockLeads');
        return MOCK_LEADS;
    }
    const response = await api.get('/leads');
    return response.data;
  },

  addLead: async (leadData: Omit<Lead, 'id' | 'createdAt' | 'status' | 'probability' | 'suggestedNextAction'>): Promise<Lead> => {
    const response = await api.post('/leads', leadData);
    return response.data;
  },

  updateLeadStage: async (leadId: string, stage: PipelineStage): Promise<Lead> => {
    const response = await api.patch(`/leads/${leadId}`, { stage });
    return response.data;
  },

  updateLead: async (leadId: string, data: Partial<Lead>): Promise<Lead> => {
    const response = await api.patch(`/leads/${leadId}`, data);
    return response.data;
  },

  deleteLead: async (leadId: string): Promise<void> => {
    await api.delete(`/leads/${leadId}`);
  },

  getAnalytics: async (): Promise<SalesAnalytics> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        return {
            activeLeads: 12,
            conversionRate: 24,
            totalDealValue: 450000,
            bestPerformingSources: [
                { source: 'LinkedIn', count: 5 },
                { source: 'Website', count: 3 }
            ],
            dealsLikelyToClose: 4
        };
    }
    const response = await api.get('/leads/analytics');
    return response.data;
  }
};