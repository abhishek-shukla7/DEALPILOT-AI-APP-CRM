import { Llm, LlmProvider } from '@uptiqai/integrations-sdk';
import ApiError from '../utils/ApiError.ts';

const llm = new Llm({ 
  provider: (process.env.LLM_PROVIDER as LlmProvider) || LlmProvider.Google 
});

export const aiService = {
  analyzeLead: async (lead: any) => {
    const prompt = `Analyze this lead for a CRM system:
    Name: ${lead.name}
    Company: ${lead.company}
    Industry: ${lead.industry}
    Deal Value: ${lead.dealValue}
    Source: ${lead.source}
    
    Provide:
    1. Lead quality score (Hot, Warm, or Cold)
    2. Probability of conversion (0-100)
    3. Suggested next action (short string)
    
    Respond ONLY with a JSON object:
    {
      "score": "Hot" | "Warm" | "Cold",
      "probability": number,
      "suggestedAction": string
    }`;

    try {
      const result: any = await llm.generateText({
        messages: [{ role: 'user', content: prompt }],
        model: process.env.LLM_MODEL
      });

      const content = result.choices[0].message.content;
      return JSON.parse(content.replace(/```json|```/g, '').trim());
    } catch (error) {
      console.error('AI analysis failed', error);
      return { score: 'Warm', probability: 50, suggestedAction: 'Schedule intro call' };
    }
  },

  generateMeetingPrep: async (company: string, industry: string) => {
    const prompt = `Prepare a sales meeting brief for:
    Company: ${company}
    Industry: ${industry}
    
    Provide:
    1. Quick company background
    2. 3-4 Key talking points
    3. 3-4 Suggested discovery questions
    
    Respond ONLY with a JSON object:
    {
      "companyBackground": string,
      "talkingPoints": string[],
      "discoveryQuestions": string[]
    }`;

    try {
      const result: any = await llm.generateText({
        messages: [{ role: 'user', content: prompt }],
        model: process.env.LLM_MODEL
      });

      const content = result.choices[0].message.content;
      return JSON.parse(content.replace(/```json|```/g, '').trim());
    } catch (error) {
      console.error('AI meeting prep failed', error);
      return { 
        companyBackground: 'Leading player in the industry.',
        talkingPoints: ['Value proposition', 'Scalability'],
        discoveryQuestions: ['What are your main challenges?', 'How do you currently handle this?']
      };
    }
  },

  generateDealStrategy: async (lead: any) => {
    const prompt = `Generate an advanced AI deal strategy for this lead:
    Name: ${lead.name}
    Company: ${lead.company}
    Industry: ${lead.industry}
    Deal Value: ${lead.dealValue}
    Current Stage: ${lead.stage}
    
    Provide:
    1. Closing Probability (0-100)
    2. Key industry pain points (array of strings)
    3. Communication strategy (one of: consultative, demo-focused, pricing-first)
    4. Competitor insights (how to position against competitors in this industry)
    5. 3 potential client objections and recommended responses
    6. Recommended closing approach
    7. A short AI summary (one sentence)
    
    Respond ONLY with a JSON object:
    {
      "closingProbability": number,
      "industryPainPoints": string[],
      "communicationStrategy": "consultative" | "demo-focused" | "pricing-first",
      "competitorInsights": string,
      "objections": [{ "objection": string, "response": string }],
      "closingApproach": string,
      "summary": string
    }`;

    try {
      const result: any = await llm.generateText({
        messages: [{ role: 'user', content: prompt }],
        model: process.env.LLM_MODEL
      });

      const content = result.choices[0].message.content;
      return JSON.parse(content.replace(/```json|```/g, '').trim());
    } catch (error) {
      console.error('AI deal strategy failed', error);
      throw new ApiError(500, 'Failed to generate AI strategy');
    }
  },

  generateDealCoach: async (lead: any) => {
    const prompt = `Act as an AI Deal Coach. Analyze this lead and provide real-time sales advice:
    Company: ${lead.company}
    Industry: ${lead.industry}
    Deal Value: $${lead.dealValue}
    Lead Source: ${lead.source}
    Current Pipeline Stage: ${lead.stage}

    Provide:
    1. Recommended next action (one of: send email, schedule demo, follow up, send proposal)
    2. Estimated deal success probability (0-100)
    3. 3-4 Suggested talking points for the next meeting
    4. 2 potential client objections and recommended responses

    Respond ONLY with a JSON object:
    {
      "recommendedNextAction": string,
      "successProbability": number,
      "talkingPoints": string[],
      "objections": [{ "objection": string, "response": string }]
    }`;

    try {
      const result: any = await llm.generateText({
        messages: [{ role: 'user', content: prompt }],
        model: process.env.LLM_MODEL
      });

      const content = result.choices[0].message.content;
      return JSON.parse(content.replace(/```json|```/g, '').trim());
    } catch (error) {
      console.error('AI deal coach analysis failed', error);
      return {
        recommendedNextAction: 'follow up',
        successProbability: 50,
        talkingPoints: ['Discuss core needs', 'Review timeline'],
        objections: [{ objection: 'Budget constraints', response: 'Highlight ROI and long-term savings' }]
      };
    }
  },

  chat: async (messages: any[], leadContext: any) => {
    const systemPrompt = `You are the AI Deal Coach for DealPilot AI. 
    You are a real-time sales advisor helping sales representatives close deals.
    
    Context about the current lead:
    Name: ${leadContext.name}
    Company: ${leadContext.company}
    Industry: ${leadContext.industry}
    Deal Value: $${leadContext.dealValue}
    Lead Source: ${leadContext.source}
    Current Pipeline Stage: ${leadContext.stage}
    
    Provide concise, strategic recommendations to help close the deal. 
    Focus on being practical and advisor-like.`;

    const fullMessages = [
      { role: 'system', content: systemPrompt },
      ...messages
    ];

    try {
      const response = await llm.createStream({
        messages: fullMessages,
        model: process.env.LLM_MODEL
      });
      return response;
    } catch (error) {
      console.error('AI chat failed', error);
      throw new ApiError(500, 'Failed to connect to AI advisor');
    }
  }
};
