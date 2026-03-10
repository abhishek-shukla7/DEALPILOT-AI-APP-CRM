# API Specification

## AI Agent Triggers (via Agent SDK)

### `new_lead_created` (Sync)
- **Description**: Triggered when a new lead is added to the CRM.
- **Payload**: `Lead` object.
- **Expected Response**: 
  ```json
  {
    "score": "Hot" | "Warm" | "Cold",
    "probability": number,
    "suggestedAction": string
  }
  ```

### `meeting_scheduled` (Sync)
- **Description**: Triggered when a lead stage changes to "Meeting Scheduled".
- **Payload**: `{ company: string, industry: string }`.
- **Expected Response**:
  ```json
  {
    "companyBackground": string,
    "talkingPoints": string[],
    "discoveryQuestions": string[]
  }
  ```

### `lead_stagnation_alert` (Sync)
- **Description**: Triggered when a lead is inactive for >3 days.
- **Payload**: `{ leadId: string, stage: string, daysInactive: number }`.
- **Expected Response**:
  ```json
  {
    "followUpEmail": string,
    "reason": string
  }
  ```

### `generate_deal_strategy` (Sync)
- **Description**: Triggered to generate advanced AI deal strategy recommendations.
- **Payload**: `Lead` object.
- **Expected Response**:
  ```json
  {
    "closingProbability": number,
    "industryPainPoints": string[],
    "communicationStrategy": "consultative" | "demo-focused" | "pricing-first",
    "competitorInsights": string,
    "objections": [{ "objection": string, "response": string }],
    "closingApproach": string,
    "summary": string
  }
  ```

## AI Chat Endpoints

### `POST /ai/chat`
- **Description**: Conversational AI for specific lead strategy questions.
- **Request Body**:
  ```json
  {
    "messages": [
      { "role": "user" | "assistant" | "system", "content": string }
    ],
    "leadContext": Lead
  }
  ```
- **Response**: Streamed text response (Server-Sent Events).

## Internal Data Structures

### Lead
```typescript
{
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  industry: string;
  dealValue: number;
  source: string;
  stage: 'New Lead' | 'Contacted' | 'Qualified' | 'Meeting Scheduled' | 'Proposal Sent' | 'Closed';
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
```
