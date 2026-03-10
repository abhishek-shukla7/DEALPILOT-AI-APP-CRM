import prisma from '../client.ts';

export const leadService = {
  getLeads: async () => {
    return await prisma.lead.findMany({
      where: { isDeleted: false },
      orderBy: { createdAt: 'desc' },
    });
  },

  getLeadById: async (id: string) => {
    return await prisma.lead.findUnique({
      where: { id, isDeleted: false },
    });
  },

  createLead: async (data: any) => {
    return await prisma.lead.create({
      data: {
        ...data,
        isDeleted: false,
      },
    });
  },

  updateLead: async (id: string, data: any) => {
    return await prisma.lead.update({
      where: { id },
      data,
    });
  },

  deleteLead: async (id: string) => {
    return await prisma.lead.update({
      where: { id },
      data: { isDeleted: true },
    });
  },

  getAnalytics: async () => {
    const leads = await prisma.lead.findMany({
      where: { isDeleted: false },
    });

    const activeLeads = leads.filter(l => l.stage !== 'Closed').length;
    const closedLeads = leads.filter(l => l.stage === 'Closed').length;
    const conversionRate = leads.length > 0 ? (closedLeads / leads.length) * 100 : 0;
    const totalDealValue = leads.reduce((acc, l) => acc + l.dealValue, 0);
    
    const sourceCounts: Record<string, number> = {};
    leads.forEach(l => {
      sourceCounts[l.source] = (sourceCounts[l.source] || 0) + 1;
    });

    const bestPerformingSources = Object.entries(sourceCounts)
      .map(([source, count]) => ({ source, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 3);

    const dealsLikelyToClose = leads.filter(l => l.status === 'Hot' && l.stage !== 'Closed').length;

    return {
      activeLeads,
      conversionRate,
      totalDealValue,
      bestPerformingSources,
      dealsLikelyToClose
    };
  }
};
