import React, { useState } from 'react';
import { MarginProvider, useMargin } from './context/MarginContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { StartPage } from './components/landing/StartPage';
import { AuthPage } from './components/auth/AuthPage';
import { QuickCalculatorPage } from './components/calculator/QuickCalculatorPage';
import { CustomerPortal } from './components/customer/CustomerPortal';
import { ExecutiveOverview } from './components/dashboard/ExecutiveOverview';
import { FlagshipDemoFlow } from './components/demo/FlagshipDemoFlow';
import { OpportunityStudio } from './components/opportunities/OpportunityStudio';
import { OpportunityDetail } from './components/opportunities/OpportunityDetail';
import { NewEnquiryModal } from './components/opportunities/NewEnquiryModal';
import { QuotesHub } from './components/quotes/QuotesHub';
import { JobsDashboard } from './components/jobs/JobsDashboard';
import { JobDetail } from './components/jobs/JobDetail';
import { ScenarioSimulator } from './components/simulator/ScenarioSimulator';
import { ProfitAutopsyView } from './components/autopsy/ProfitAutopsyView';
import { RisksAndCollections } from './components/risks/RisksAndCollections';
import { AgentObservability } from './components/activity/AgentObservability';
import { ServicesAndCosts } from './components/settings/ServicesAndCosts';
import { CustomerLedger } from './components/settings/CustomerLedger';
import { CommercialPolicySettings } from './components/settings/CommercialPolicySettings';
import { IntegrationsHub } from './components/settings/IntegrationsHub';

const MainLayout: React.FC = () => {
  const { activeTab, currentUser } = useMargin();
  const [isNewEnquiryModalOpen, setIsNewEnquiryModalOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // Full-page standalone views
  if (activeTab === 'start') {
    return <StartPage />;
  }

  if (activeTab === 'auth') {
    return <AuthPage />;
  }

  if (activeTab === 'quick_calculator') {
    return <QuickCalculatorPage />;
  }

  if (activeTab === 'customer_portal') {
    return <CustomerPortal />;
  }

  // If customer logs in and is on an owner route, divert to customer portal
  if (currentUser?.role === 'customer' && activeTab !== 'flagship_demo') {
    return <CustomerPortal />;
  }

  // Business Owner Workspace
  const renderActiveView = () => {
    switch (activeTab) {
      case 'overview':
        return <ExecutiveOverview />;
      case 'flagship_demo':
        return <FlagshipDemoFlow />;
      case 'opportunities':
        return <OpportunityStudio onOpenNew={() => setIsNewEnquiryModalOpen(true)} />;
      case 'opportunity_detail':
        return <OpportunityDetail />;
      case 'quotes':
        return <QuotesHub />;
      case 'jobs':
        return <JobsDashboard />;
      case 'job_detail':
        return <JobDetail />;
      case 'simulator':
        return <ScenarioSimulator />;
      case 'autopsy':
        return <ProfitAutopsyView />;
      case 'risks':
        return <RisksAndCollections />;
      case 'activity':
        return <AgentObservability />;
      case 'services':
        return <ServicesAndCosts />;
      case 'customers':
        return <CustomerLedger />;
      case 'settings':
        return <CommercialPolicySettings />;
      case 'integrations':
        return <IntegrationsHub />;
      default:
        return <ExecutiveOverview />;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 antialiased selection:bg-emerald-500 selection:text-slate-950 transition-colors">
      {/* Persistent Desktop Sidebar & Mobile Drawer */}
      <Sidebar
        isMobileOpen={isMobileNavOpen}
        onCloseMobile={() => setIsMobileNavOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        <Header
          onOpenNewEnquiry={() => setIsNewEnquiryModalOpen(true)}
          onToggleMobileNav={() => setIsMobileNavOpen(!isMobileNavOpen)}
        />

        <main id="margin-main-content" className="flex-1 overflow-y-auto bg-slate-50/80 dark:bg-slate-950/80 transition-colors">
          {renderActiveView()}
        </main>
      </div>

      {/* New Enquiry Submission Modal */}
      <NewEnquiryModal
        isOpen={isNewEnquiryModalOpen}
        onClose={() => setIsNewEnquiryModalOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <MarginProvider>
      <MainLayout />
    </MarginProvider>
  );
}
