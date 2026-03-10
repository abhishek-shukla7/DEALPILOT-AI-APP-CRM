import { Lead } from '../types/crm';
import { api } from '../lib/api';
import { emitter } from '../agentSdk';
import { AGENT_CONFIGS } from '../agentSdk/agents';

const AGENT_ID = AGENT_CONFIGS[0].id;

export const aiService = {
  generateEmail: async (lead: Lead): Promise<string> => {
    try {
      const result = await emitter.emit({
        agentId: AGENT_ID,
        event: 'lead_stagnation_alert',
        payload: { 
          leadId: lead.id, 
          stage: lead.stage, 
          company: lead.company,
          industry: lead.industry,
          name: lead.name
        },
        uid: crypto.randomUUID()
      });
      
      return result?.followUpEmail || `Hi ${lead.name},

I'm reaching out from the sales team. We'd love to discuss how our solutions can help ${lead.company} in the ${lead.industry} space.

Best regards,
DealPilot Team`;
    } catch (error) {
      console.error('Email generation failed', error);
      return `Hi ${lead.name},

Hope you're having a great week! I wanted to follow up on our last conversation regarding ${lead.company}.`;
    }
  },

  generateDealStrategy: async (lead: Lead): Promise<any> => {
    try {
      const result = await emitter.emit({
        agentId: AGENT_ID,
        event: 'generate_deal_strategy',
        payload: { ...lead },
        uid: crypto.randomUUID()
      });
      return result;
    } catch (error) {
      console.error('Deal strategy generation failed', error);
      throw error;
    }
  },

  generateDealCoach: async (lead: Lead): Promise<any> => {
    try {
      const response = await api.post('/ai/deal-coach', lead);
      return response.data;
    } catch (error) {
      console.error('Deal coach generation failed', error);
      throw error;
    }
  }
};