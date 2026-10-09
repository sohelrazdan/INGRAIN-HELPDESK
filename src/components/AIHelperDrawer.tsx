import React, { useState } from 'react';
import { useHelpDesk } from '../context/HelpDeskContext';
import { DepartmentType, TicketPriority } from '../types';
import { 
  Sparkles, 
  X, 
  Send, 
  ArrowRight, 
  Lightbulb, 
  CheckCircle, 
  Layers, 
  Clock, 
  BookOpen 
} from 'lucide-react';

interface AIHelperDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyTicketDraft: (draft: {
    department: DepartmentType;
    category: string;
    priority: TicketPriority;
    subject: string;
    description: string;
  }) => void;
  onSelectArticle: (articleId: string) => void;
}

export const AIHelperDrawer: React.FC<AIHelperDrawerProps> = ({
  isOpen,
  onClose,
  onApplyTicketDraft,
  onSelectArticle
}) => {
  const { articles, departments } = useHelpDesk();
  const [promptInput, setPromptInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{
    suggestedDepartment: DepartmentType;
    suggestedCategory: string;
    suggestedPriority: TicketPriority;
    generatedSubject: string;
    summary: string;
    suggestedSolutions: string[];
    matchingArticleId?: string;
  } | null>(null);

  if (!isOpen) return null;

  const handleAnalyze = () => {
    if (!promptInput.trim()) return;
    setIsAnalyzing(true);

    setTimeout(() => {
      const lower = promptInput.toLowerCase();

      let dept: DepartmentType = 'IT Support';
      let cat = 'System Access';
      let priority: TicketPriority = 'Medium';
      let solutions: string[] = [];
      let articleMatchId: string | undefined = undefined;

      if (lower.includes('revit') || lower.includes('bim') || lower.includes('render') || lower.includes('plotter') || lower.includes('rhino') || lower.includes('autocad')) {
        if (lower.includes('plot') || lower.includes('blueprint') || lower.includes('paper')) {
          dept = 'Admin Support';
          cat = 'Office Maintenance';
          solutions = [
            'Ensure the 80 gsm roll is seated properly in Plotter Wing A',
            'Clear cutter carriage and check ink cartridges via front display panel',
            'Coordinate with Keshav Ramane in Admin Support for roll replenishment'
          ];
          articleMatchId = 'kb_04';
        } else {
          dept = 'IT Support';
          cat = lower.includes('render') || lower.includes('gpu') ? 'Hardware Request' : 'Software Installation';
          solutions = [
            'Ensure your Revit 2026 build matches the central model service pack',
            'Verify GPU drivers are updated via IT Operations',
            'Contact Sohel Shaikh in IT Support for license and workstation access'
          ];
          articleMatchId = 'kb_01';
        }
      } else if (lower.includes('leave') || lower.includes('vacation') || lower.includes('salary') || lower.includes('payslip') || lower.includes('attendance')) {
        dept = 'HR Support';
        if (lower.includes('leave') || lower.includes('vacation')) {
          cat = 'Leave Request';
          priority = 'Low';
          solutions = [
            'Check your Earned Leave balance on the HRMS portal (21 days annual accrual)',
            'Notify your Studio Principal at least 48 hours prior to leave'
          ];
          articleMatchId = 'kb_05';
        } else {
          cat = 'Salary Query';
          priority = 'Medium';
          solutions = [
            'Salary disbursements occur on the 30th of each calendar month',
            'Ensure your biometric check-ins are synchronized with the attendance log'
          ];
        }
      } else if (lower.includes('flight') || lower.includes('hotel') || lower.includes('train booking') || lower.includes('cab booking') || lower.includes('travel ticket') || lower.includes('site travel') || lower.includes('visa') || lower.includes('per diem')) {
        dept = 'Travel Desk';
        cat = lower.includes('hotel') ? 'Hotel & Accommodation Request' :
              lower.includes('international') ? 'International Flight Booking' :
              lower.includes('train') ? 'Train / Rail Reservation' :
              lower.includes('visa') ? 'Visa Assistance & Travel Insurance' :
              'Domestic Flight Booking';
        priority = lower.includes('urgent') ? 'Critical' : 'High';
        solutions = [
          'Submit travel requests at least 72 hours in advance for domestic and 14 days for international itineraries',
          'Ensure project code and director approval email are attached',
          'Contact Pooja Sharma at travel@ingrainarchitects.com for emergency reschedule'
        ];
      } else if (lower.includes('travel') || lower.includes('expense') || lower.includes('reimburse') || lower.includes('invoice') || lower.includes('bill')) {
        dept = 'Finance Support';
        cat = 'Expense Claim';
        solutions = [
          'Attach itemized GST tax invoices (summary credit card slips are rejected)',
          'Ensure site visit pre-approval slip from the Project Director is attached'
        ];
        articleMatchId = 'kb_03';
      } else if (lower.includes('vpn') || lower.includes('remote') || lower.includes('wifi') || lower.includes('network')) {
        dept = 'IT Support';
        cat = 'VPN Access';
        solutions = [
          'Verify connection to vpn.ingrainarchitects.com with 2FA authenticator',
          'Disconnect any conflicting personal VPN clients or tethering firewalls'
        ];
        articleMatchId = 'kb_02';
      } else if (lower.includes('chair') || lower.includes('desk') || lower.includes('coffee') || lower.includes('stationery') || lower.includes('maintenance')) {
        dept = 'Admin Support';
        cat = lower.includes('stationery') ? 'Stationery' : 'Facility Issue';
        solutions = [
          'Admin supplies replenishment orders are processed every Tuesday and Thursday',
          'For urgent facility repairs, notify the Studio floor manager'
        ];
      } else if (lower.includes('proposal') || lower.includes('contract') || lower.includes('agreement') || lower.includes('client profile') || lower.includes('commercial')) {
        dept = 'Contracts';
        cat = lower.includes('delay') ? 'Proposal Submission Delay' : 
              lower.includes('profile') ? 'Client Profile Delay / Information Pending' :
              lower.includes('review') ? 'Contract Review Required' : 
              lower.includes('approval') ? 'Approval / Commercial Confirmation Pending' :
              'Proposal Revision Required';
        priority = 'High';
        solutions = [
          'Review proposal terms against the standard Ingrain architect fee schedule',
          'Check client KYC and GST/PAN profile details in the legal folder',
          'Notify accounts@ingrainarchitects.com and hr@ingrainarchitects.com for confirmation'
        ];
      }

      if (lower.includes('urgent') || lower.includes('critical') || lower.includes('client meeting') || lower.includes('crash') || lower.includes('today')) {
        priority = 'Critical';
      } else if (lower.includes('soon') || lower.includes('tomorrow') || lower.includes('high')) {
        priority = 'High';
      }

      setAnalysisResult({
        suggestedDepartment: dept,
        suggestedCategory: cat,
        suggestedPriority: priority,
        generatedSubject: promptInput.length > 55 ? `${promptInput.substring(0, 52)}...` : promptInput,
        summary: `Categorized under ${dept} based on architectural studio operational workflows. Target SLA response time: ${departments.find(d => d.name === dept)?.slaTargetHours || 8}h.`,
        suggestedSolutions: solutions,
        matchingArticleId: articleMatchId
      });
      setIsAnalyzing(false);
    }, 450);
  };

  const handleApply = () => {
    if (!analysisResult) return;
    onApplyTicketDraft({
      department: analysisResult.suggestedDepartment,
      category: analysisResult.suggestedCategory,
      priority: analysisResult.suggestedPriority,
      subject: analysisResult.generatedSubject,
      description: promptInput
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="relative w-full max-w-md bg-white dark:bg-[#1E262B] h-full shadow-2xl border-l border-slate-200 dark:border-slate-800 flex flex-col z-50">
        
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-[#FF6B00]/10 text-[#FF6B00]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                Ingrain Smart Assistant
              </div>
              <div className="text-[11px] text-slate-400">
                Automatic Triage & Knowledge Resolver
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5 text-xs">
          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
              Describe your issue in plain words
            </label>
            <p className="text-slate-400 text-[11px] mb-2">
              Tell the assistant what happened (e.g. &ldquo;Revit 2026 crashing during model sync for client presentation tomorrow&rdquo;)
            </p>
            <div className="relative">
              <textarea
                rows={3}
                value={promptInput}
                onChange={e => setPromptInput(e.target.value)}
                placeholder="Example: Need urgent GPU render farm allocation for BKC commercial tower submission..."
                className="w-full p-3 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-1 focus:ring-[#FF6B00]"
              />
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing || !promptInput.trim()}
                className="mt-2 w-full flex items-center justify-center gap-1.5 px-3 py-2 bg-[#263238] dark:bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-800 dark:hover:bg-slate-700 transition-colors disabled:opacity-50"
              >
                {isAnalyzing ? (
                  <span>Analyzing Issue...</span>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-[#FF6B00]" />
                    <span>Run Smart Triage</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Analysis Result Card */}
          {analysisResult && (
            <div className="bg-slate-50 dark:bg-slate-900/60 rounded-xl p-4 border border-slate-200 dark:border-slate-800 space-y-4 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <span className="font-bold text-slate-900 dark:text-white text-xs">
                  Classification & Routing
                </span>
                <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded font-semibold">
                  Auto-Triaged
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="p-2 rounded bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                  <span className="text-slate-400 block text-[10px]">Department</span>
                  <strong className="text-slate-800 dark:text-slate-200">{analysisResult.suggestedDepartment}</strong>
                </div>
                <div className="p-2 rounded bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                  <span className="text-slate-400 block text-[10px]">Category</span>
                  <strong className="text-slate-800 dark:text-slate-200">{analysisResult.suggestedCategory}</strong>
                </div>
                <div className="p-2 rounded bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 col-span-2">
                  <span className="text-slate-400 block text-[10px]">Priority Assessment</span>
                  <strong className={
                    analysisResult.suggestedPriority === 'Critical' ? 'text-red-600' :
                    analysisResult.suggestedPriority === 'High' ? 'text-amber-600' : 'text-slate-800 dark:text-slate-200'
                  }>
                    {analysisResult.suggestedPriority}
                  </strong>
                </div>
              </div>

              {/* Instant suggested solutions */}
              {analysisResult.suggestedSolutions.length > 0 && (
                <div className="space-y-2 pt-1">
                  <div className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                    <span>Try Before Raising Ticket:</span>
                  </div>
                  <ul className="space-y-1.5 text-slate-600 dark:text-slate-300 text-[11px] list-disc pl-4">
                    {analysisResult.suggestedSolutions.map((sol, idx) => (
                      <li key={idx}>{sol}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Matching Article CTA */}
              {analysisResult.matchingArticleId && (
                <div className="p-2.5 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-900/50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                    <span className="text-blue-900 dark:text-blue-300 text-[11px] font-medium">
                      Matched Guide Available
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      if (analysisResult.matchingArticleId) {
                        onSelectArticle(analysisResult.matchingArticleId);
                        onClose();
                      }
                    }}
                    className="text-[10px] font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                  >
                    Read Guide →
                  </button>
                </div>
              )}

              {/* Action to auto-populate ticket */}
              <button
                onClick={handleApply}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-[#FF6B00] hover:bg-[#e05e00] text-white font-semibold rounded-lg transition-colors shadow-xs"
              >
                <span>Populate & Raise Ticket</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Quick Presets */}
          <div className="pt-2">
            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block mb-2">
              Common Architecture Studio Scenarios
            </span>
            <div className="space-y-1.5">
              {[
                'Revit central model worksharing sync timeout error',
                'Need A0 presentation matte paper roll in Plotter B',
                'GlobalProtect VPN connection drops when inspecting site on mobile hotspot',
                'Claiming cab and train reimbursement for Pune site survey'
              ].map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setPromptInput(preset);
                  }}
                  className="w-full text-left p-2 rounded bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] transition-colors border border-slate-200/60 dark:border-slate-700/60"
                >
                  &ldquo;{preset}&rdquo;
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
