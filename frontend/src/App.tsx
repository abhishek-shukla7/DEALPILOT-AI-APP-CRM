import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Pipeline } from './components/Pipeline';
import { LeadsList } from './components/LeadsList';
import { NewLeadModal } from './components/NewLeadModal';
import { Settings } from './components/Settings';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isNewLeadModalOpen, setIsNewLeadModalOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleLeadAdded = () => {
    setRefreshKey(prev => prev + 1);
    setActiveTab('pipeline');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard key={refreshKey} />;
      case 'pipeline':
        return <Pipeline key={refreshKey} />;
      case 'leads':
        return <LeadsList key={refreshKey} />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard key={refreshKey} />;
    }
  };

  // Overriding the layout's "New Lead" button click by passing it down if needed, 
  // but for simplicity I'll add a listener or just use the modal trigger in the layout
  // I will modify Layout.tsx slightly to accept an onNewLead click

  return (
    <>
      <Layout 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onNewLead={() => setIsNewLeadModalOpen(true)}
      >
        <div className="flex justify-between items-center mb-6 lg:hidden">
           <button 
            onClick={() => setIsNewLeadModalOpen(true)}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-xl font-bold shadow-lg shadow-indigo-600/20 transition-all"
          >
            + New Lead
          </button>
        </div>
        
        {/* We can also add a floating action button for mobile or just use the header one */}
        <div className="hidden lg:block">
           {/* The header in Layout.tsx has a New Lead button, but it's not connected. 
               I'll update Layout.tsx to handle the click. */}
        </div>

        {renderContent()}
      </Layout>

      <NewLeadModal 
        isOpen={isNewLeadModalOpen} 
        onClose={() => setIsNewLeadModalOpen(false)} 
        onLeadAdded={handleLeadAdded}
      />
      
      {/* Re-wiring the Layout button via a portal-like approach or just passing props */}
      <div 
        onClick={() => setIsNewLeadModalOpen(true)}
        className="fixed bottom-8 right-8 lg:hidden bg-indigo-600 text-white p-4 rounded-full shadow-2xl z-40 cursor-pointer hover:scale-110 transition-transform"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
      </div>
    </>
  );
}

export default App;