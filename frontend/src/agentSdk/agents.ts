import { z } from 'zod';
import { AgentConfig } from './types';

export const AGENT_CONFIGS: AgentConfig[] = [
  {
    "id": "4adcb152-ab74-446f-be15-8576e6d5807d",
    "name": "AI Sales Copilot",
    "description": "An AI Sales Copilot to maximize lead conversion and assist sales representatives by analyzing incoming lead data, generating personalized outreach emails, and monitoring the sales pipeline.",
    "triggerEvents": [
      {
        "type": "sync",
        "name": "new_lead_created",
        "description": "When a new lead is added to the CRM, the agent should immediately analyze the lead data to provide a quality score (Hot/Warm/Cold) and suggest the first outreach step.",
        "outputSchema": z.object({
          score: z.enum(['Hot', 'Warm', 'Cold']),
          probability: z.number(),
          suggestedAction: z.string()
        })
      },
      {
        "type": "sync",
        "name": "meeting_scheduled",
        "description": "When a lead's status changes to 'Meeting Scheduled', the agent should generate a company background brief, key talking points, and suggested discovery questions.",
        "outputSchema": z.object({
          companyBackground: z.string(),
          talkingPoints: z.array(z.string()),
          discoveryQuestions: z.array(z.string())
        })
      },
      {
        "type": "sync",
        "name": "lead_stagnation_alert",
        "description": "When a lead remains in the same pipeline stage without activity for more than 3 days, the agent should notify the user and generate a personalized follow-up email draft.",
        "outputSchema": z.object({
          followUpEmail: z.string(),
          reason: z.string()
        })
      },
      {
        "type": "sync",
        "name": "generate_deal_strategy",
        "description": "Generates an advanced AI deal strategy including closing probability, industry pain points, communication strategy, competitor insights, and objection handling responses.",
        "outputSchema": z.object({
          closingProbability: z.number(),
          industryPainPoints: z.array(z.string()),
          communicationStrategy: z.enum(['consultative', 'demo-focused', 'pricing-first']),
          competitorInsights: z.string(),
          objections: z.array(z.object({
            objection: z.string(),
            response: z.string()
          })),
          closingApproach: z.string(),
          summary: z.string()
        })
      }
    ],
    "config": {
      "appId": "ad273a15-e092-4868-9ba7-ac00354ccc53",
      "accountId": "b1eef65a-729f-4fef-871e-122babc9ab2c",
      "widgetKey": "cIfeEeO8GU4WII7LLYsF08U6he9Fx0wOcoOKJwFi"
    }
  }
];