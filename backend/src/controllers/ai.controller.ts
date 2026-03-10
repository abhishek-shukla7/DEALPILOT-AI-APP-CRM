import { Context } from 'hono';
import { aiService } from '../services/ai.service.ts';
import { leadService } from '../services/lead.service.ts';
import catchAsync from '../utils/catchAsync.ts';

export const aiController = {
  generateDealStrategy: catchAsync(async (c: Context) => {
    const data = await c.req.json();
    const strategy = await aiService.generateDealStrategy(data);
    
    // Optionally save it to the lead if ID is provided
    if (data.id) {
        const lead = await leadService.getLeadById(data.id);
        if (lead) {
            await leadService.updateLead(data.id, {
                aiInsights: {
                    ...((lead.aiInsights as any) || {}),
                    dealStrategy: strategy
                }
            });
        }
    }
    
    return c.json(strategy);
  }),

  generateDealCoach: catchAsync(async (c: Context) => {
    const data = await c.req.json();
    const coachAdvice = await aiService.generateDealCoach(data);
    
    if (data.id) {
        const lead = await leadService.getLeadById(data.id);
        if (lead) {
            await leadService.updateLead(data.id, {
                aiInsights: {
                    ...((lead.aiInsights as any) || {}),
                    dealCoach: coachAdvice
                }
            });
        }
    }
    
    return c.json(coachAdvice);
  }),

  chat: catchAsync(async (c: Context) => {
    const { messages, leadContext } = await c.req.json();
    const result = await aiService.chat(messages, leadContext);
    
    c.header('Content-Type', 'text/event-stream');
    c.header('Cache-Control', 'no-cache');
    c.header('Connection', 'keep-alive');
    
    return c.body(result.data);
  })
};
