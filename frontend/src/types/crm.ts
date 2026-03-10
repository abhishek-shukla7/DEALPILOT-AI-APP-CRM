export type PipelineStage = 'New Lead' | 'Contacted' | 'Qualified' | 'Meeting Scheduled' | 'Proposal Sent' | 'Closed';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  industry: string;
  dealValue: number;
  source: string;
  stage: PipelineStage;
  status: 'Hot' | 'Warm' | 'Cold';
  probability: number;
  suggestedNextAction: string;
  lastContactedAt?: string;
  createdAt: string;
  aiInsights?: {
    companyBackground?: string;
    talkingPoints?: string[];
    discoveryQuestions?: string[];
    followUpEmail?: string;
    dealStrategy?: {
      closingProbability: number;
      industryPainPoints: string[];
      communicationStrategy: 'consultative' | 'demo-focused' | 'pricing-first';
      competitorInsights: string;
      objections: { objection: string; response: string }[];
      closingApproach: string;
      summary: string;
    };
    dealCoach?: {
      recommendedNextAction: string;
      successProbability: number;
      talkingPoints: string[];
      objections: { objection: string; response: string }[];
    };
  };
}

export interface SalesAnalytics {
  activeLeads: number;
  conversionRate: number;
  totalDealValue: number;
  bestPerformingSources: { source: string; count: number }[];
  dealsLikelyToClose: number;
}
