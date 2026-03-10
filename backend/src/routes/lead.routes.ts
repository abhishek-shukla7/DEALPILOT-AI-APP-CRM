import { Hono } from 'hono';
import { leadController } from '../controllers/lead.controller.ts';

const leadRoutes = new Hono();

leadRoutes.get('/', leadController.getLeads);
leadRoutes.get('/analytics', leadController.getAnalytics);
leadRoutes.get('/:id', leadController.getLead);
leadRoutes.post('/', leadController.createLead);
leadRoutes.patch('/:id', leadController.updateLead);
leadRoutes.delete('/:id', leadController.deleteLead);

export default leadRoutes;
