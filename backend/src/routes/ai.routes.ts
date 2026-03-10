import { Hono } from 'hono';
import { aiController } from '../controllers/ai.controller.ts';

const aiRoutes = new Hono();

aiRoutes.post('/deal-strategy', aiController.generateDealStrategy);
aiRoutes.post('/deal-coach', aiController.generateDealCoach);
aiRoutes.post('/chat', aiController.chat);

export default aiRoutes;
