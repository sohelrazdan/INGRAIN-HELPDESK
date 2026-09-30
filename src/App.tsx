import React, { useState } from 'react';
import { HelpDeskProvider, useHelpDesk } from './context/HelpDeskContext';
import { Navbar } from './components/Navbar';
import { SearchModal } from './components/SearchModal';
import { AIHelperDrawer } from './components/AIHelperDrawer';
import { EmailSimulationModal } from './components/EmailSimulationModal';
import { LoginPage } from './screens/LoginPage';
import { EmployeeDashboard } from './screens/EmployeeDashboard';
import { RaiseTicketPage } from './screens/RaiseTicketPage';
import { TicketDetailsPage } from './screens/TicketDetailsPage';
import { MyTicketsPage } from './screens/MyTicketsPage';
import { DepartmentDashboard } from './screens/DepartmentDashboard';
import { ManagementAnalyticsDashboard } from './screens/ManagementAnalyticsDashboard';
import { KnowledgeBasePage } from './screens/KnowledgeBasePage';
import { AdminSettingsPage } from './screens/AdminSettingsPage';
import { DepartmentType, TicketPriority } from './types';
import { 
  Home, 
  Ticket, 
  BookOpen, 
  PlusCircle, 
  BarChart3, 
  Building2,
  Sparkles
} from 'lucide-react';

function HelpDeskAppContent() {
  const { currentUser } = useHelpDesk();

  // Navigation tab state
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [selectedDeptForRaise, setSelectedDeptForRaise] = useState<DepartmentType | undefined>(undefined);
  const [selectedArticleId, setSelectedArticleId] = useState<string | undefined>(undefined);
  const [ticketDraft, setTicketDraft] = useState<{
    department: DepartmentType;
    category: string;
    priority: TicketPriority;
    subject: string;
    description: string;
  } | undefined>(undefined);

  // Modals state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAIHelperOpen, setIsAIHelperOpen] = useState(false);

  const handleNavigate = (tab: string, params?: { ticketId?: string; department?: DepartmentType; articleId?: string }) => {
    if (params?.ticketId) {
      setSelectedTicketId(params.ticketId);
      setCurrentTab('ticket-details');
      return;
    }
    if (params?.department) {
      setSelectedDeptForRaise(params.department);
      setCurrentTab('raise-ticket');
      return;
    }
    if (params?.articleId) {
      setSelectedArticleId(params.articleId);
      setCurrentTab('knowledge-base');
      return;
    }
    setCurrentTab(tab);
  };

  const handleOpenTicket = (ticketId: string) => {
    setSelectedTicketId(ticketId);
    setCurrentTab('ticket-details');
  };

  const handleOpenArticle = (articleId: string) => {
    setSelectedArticleId(articleId);
    setCurrentTab('knowledge-base');
  };

  const handleApplyAIDraft = (draft: {
    department: DepartmentType;
    category: string;
    priority: TicketPriority;
    subject: string;
    description: string;
  }) => {
    setTicketDraft(draft);
    setCurrentTab('raise-ticket');
  };

  // If on login screen
  if (currentTab === 'login') {
    return <LoginPage onLoginSuccess={() => setCurrentTab('dashboard')} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#151B1E] text-slate-900 dark:text-slate-100 flex flex-col transition-colors selection:bg-[#FF6B00]/20 selection:text-[#FF6B00]">
      
      {/* 3-Zone Strict Top Bar Navigation */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={(tab) => {
          if (tab === 'login') {
            setCurrentTab('login');
          } else {
            setCurrentTab(tab);
          }
        }}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAIHelper={() => setIsAIHelperOpen(true)}
      />

      {/* Main Viewport Container */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-20 md:pb-8">
        {currentTab === 'dashboard' && (
          <EmployeeDashboard onNavigate={handleNavigate} />
        )}

        {currentTab === 'raise-ticket' && (
          <RaiseTicketPage
            initialDepartment={selectedDeptForRaise}
            initialDraft={ticketDraft}
            onTicketCreated={(newId) => {
              setTicketDraft(undefined);
              setSelectedTicketId(newId);
              setCurrentTab('ticket-details');
            }}
            onNavigateToArticle={handleOpenArticle}
            onCancel={() => {
              setTicketDraft(undefined);
              setCurrentTab('dashboard');
            }}
          />
        )}

        {currentTab === 'ticket-details' && selectedTicketId && (
          <TicketDetailsPage
            ticketId={selectedTicketId}
            onBack={() => setCurrentTab('tickets')}
          />
        )}

        {currentTab === 'tickets' && (
          <MyTicketsPage
            onSelectTicket={handleOpenTicket}
            onRaiseTicket={() => {
              setSelectedDeptForRaise(undefined);
              setTicketDraft(undefined);
              setCurrentTab('raise-ticket');
            }}
          />
        )}

        {currentTab === 'dept-queue' && (
          <DepartmentDashboard
            onSelectTicket={handleOpenTicket}
            onRaiseTicket={() => {
              setSelectedDeptForRaise(undefined);
              setTicketDraft(undefined);
              setCurrentTab('raise-ticket');
            }}
          />
        )}

        {currentTab === 'analytics' && (
          <ManagementAnalyticsDashboard
            onSelectDepartment={(dept) => {
              setCurrentTab('dept-queue');
            }}
          />
        )}

        {currentTab === 'knowledge-base' && (
          <KnowledgeBasePage
            initialArticleId={selectedArticleId}
            onRaiseTicket={() => {
              setSelectedDeptForRaise(undefined);
              setTicketDraft(undefined);
              setCurrentTab('raise-ticket');
            }}
          />
        )}

        {currentTab === 'admin-settings' && (
          <AdminSettingsPage />
        )}
      </main>

      {/* Quick Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectTicket={handleOpenTicket}
        onSelectArticle={handleOpenArticle}
      />

      {/* Smart Assistant Drawer */}
      <AIHelperDrawer
        isOpen={isAIHelperOpen}
        onClose={() => setIsAIHelperOpen(false)}
        onApplyTicketDraft={handleApplyAIDraft}
        onSelectArticle={handleOpenArticle}
      />

      {/* Corporate Email Notification Preview Modal */}
      <EmailSimulationModal
        onNavigateToTicket={handleOpenTicket}
      />

      {/* Mobile Sticky Bottom Navigation (Adhering to mobile guidelines: <= 15% viewport height) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-[#1E262B]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-3 py-2 flex items-center justify-around text-[10px] font-medium shadow-lg">
        <button
          onClick={() => setCurrentTab('dashboard')}
          className={`flex flex-col items-center gap-0.5 ${currentTab === 'dashboard' ? 'text-[#FF6B00] font-bold' : 'text-slate-500'}`}
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </button>

        <button
          onClick={() => setCurrentTab('tickets')}
          className={`flex flex-col items-center gap-0.5 ${currentTab === 'tickets' ? 'text-[#FF6B00] font-bold' : 'text-slate-500'}`}
        >
          <Ticket className="w-4 h-4" />
          <span>Requests</span>
        </button>

        <button
          onClick={() => {
            setSelectedDeptForRaise(undefined);
            setTicketDraft(undefined);
            setCurrentTab('raise-ticket');
          }}
          className="flex flex-col items-center gap-0.5 text-white bg-[#FF6B00] p-1.5 -mt-4 rounded-full shadow-md"
        >
          <PlusCircle className="w-5 h-5" />
        </button>

        <button
          onClick={() => setCurrentTab('knowledge-base')}
          className={`flex flex-col items-center gap-0.5 ${currentTab === 'knowledge-base' ? 'text-[#FF6B00] font-bold' : 'text-slate-500'}`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Guides</span>
        </button>

        {currentUser.role === 'admin' ? (
          <button
            onClick={() => setCurrentTab('analytics')}
            className={`flex flex-col items-center gap-0.5 ${currentTab === 'analytics' ? 'text-[#FF6B00] font-bold' : 'text-slate-500'}`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Reports</span>
          </button>
        ) : (
          <button
            onClick={() => setIsAIHelperOpen(true)}
            className="flex flex-col items-center gap-0.5 text-slate-500"
          >
            <Sparkles className="w-4 h-4 text-[#FF6B00]" />
            <span>Assist</span>
          </button>
        )}
      </div>

    </div>
  );
}

export default function App() {
  return (
    <HelpDeskProvider>
      <HelpDeskAppContent />
    </HelpDeskProvider>
  );
}
