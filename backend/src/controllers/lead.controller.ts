import { Context } from 'hono';
import { leadService } from '../services/lead.service.ts';
import { aiService } from '../services/ai.service.ts';
import catchAsync from '../utils/catchAsync.ts';

export const leadController = {
  getLeads: catchAsync(async (c: Context) => {
    const leads = await leadService.getLeads();
    return c.json(leads);
  }),

  getLead: catchAsync(async (c: Context) => {
    const id = c.req.param('id');
    const lead = await leadService.getLeadById(id);
    return c.json(lead);
  }),

  createLead: catchAsync(async (c: Context) => {
    const data = await c.req.json();
    
    // Initial AI analysis
    const aiAnalysis = await aiService.analyzeLead(data);
    
    const lead = await leadService.createLead({
      ...data,
      status: aiAnalysis.score,
      probability: aiAnalysis.probability,
      suggestedNextAction: aiAnalysis.suggestedAction,
      stage: 'New Lead'
    });
    
    return c.json(lead, 201);
  }),

  updateLead: catchAsync(async (c: Context) => {
    const id = c.req.param('id');
    const data = await c.req.json();
    
    const oldLead = await leadService.getLeadById(id);
    if (!oldLead) return c.json({ error: 'Lead not found' }, 404);

    // If stage changed to Meeting Scheduled, trigger AI prep
    if (data.stage === 'Meeting Scheduled' && oldLead.stage !== 'Meeting Scheduled') {
      const prep = await aiService.generateMeetingPrep(oldLead.company, oldLead.industry);
      data.aiInsights = {
        ...((oldLead.aiInsights as any) || {}),
        companyBackground: prep.companyBackground,
        talkingPoints: prep.talkingPoints,
        discoveryQuestions: prep.discoveryQuestions
      };
      data.suggestedNextAction = 'Review meeting prep';
    }

    const lead = await leadService.updateLead(id, data);
    return c.json(lead);
  }),

  deleteLead: catchAsync(async (c: Context) => {
    const id = c.req.param('id');
    await leadService.deleteLead(id);
    return c.json({ message: 'Lead deleted successfully' });
  }),

  getAnalytics: catchAsync(async (c: Context) => {
    const analytics = await leadService.getAnalytics();
    return c.json(analytics);
  })
};
