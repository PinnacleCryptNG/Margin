import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  BusinessPolicy,
  Customer,
  ServiceItem,
  Opportunity,
  Job,
  Quote,
  Expense,
  ScopeChange,
  ScenarioSimulationResult,
  ScenarioSimulationInput,
  AgentRunLog,
  ProfitAutopsy,
  AIDecisionOutput,
  DecisionType,
  User,
  AccountingIntegrationState,
  WebhookEventLog,
  OcrExtractedInvoice,
  SubcontractorBenchmarkResult,
} from '../lib/types';
import {
  INITIAL_BUSINESS_POLICY,
  INITIAL_SERVICES,
  INITIAL_CUSTOMERS,
  INITIAL_OPPORTUNITIES,
  INITIAL_JOBS,
  INITIAL_SIMULATIONS,
  INITIAL_AGENT_LOGS,
} from '../lib/mockData';
import { calculateJobEconomics, calculateScopeChange, minimumProfitablePrice } from '../lib/economics';
import confetti from 'canvas-confetti';

export type ActiveTab =
  | 'start'
  | 'auth'
  | 'quick_calculator'
  | 'overview'
  | 'opportunities'
  | 'opportunity_detail'
  | 'quotes'
  | 'jobs'
  | 'job_detail'
  | 'simulator'
  | 'autopsy'
  | 'risks'
  | 'activity'
  | 'services'
  | 'customers'
  | 'settings'
  | 'integrations'
  | 'flagship_demo'
  | 'customer_portal';

export type ThemeMode = 'light' | 'dark';

interface Toast {
  id: string;
  type: 'success' | 'warning' | 'info' | 'error';
  title: string;
  message: string;
}

interface MarginContextType {
  policy: BusinessPolicy;
  updatePolicy: (updates: Partial<BusinessPolicy>) => void;
  services: ServiceItem[];
  addService: (service: Omit<ServiceItem, 'id'>) => void;
  updateService: (id: string, updates: Partial<ServiceItem>) => void;
  customers: Customer[];
  addCustomer: (customer: Omit<Customer, 'id' | 'totalSpend' | 'jobsCompleted' | 'averageMargin'>) => void;
  opportunities: Opportunity[];
  activeOpportunityId: string | null;
  setActiveOpportunityId: (id: string | null) => void;
  addOpportunity: (opp: Partial<Opportunity>) => Promise<string>;
  evaluateOpportunity: (id: string) => Promise<AIDecisionOutput | null>;
  quotes: Quote[];
  createQuoteFromOpportunity: (oppId: string, customPrice?: number) => Quote;
  approveQuote: (quoteId: string) => void;
  convertQuoteToJob: (quoteId: string) => string;
  jobs: Job[];
  activeJobId: string | null;
  setActiveJobId: (id: string | null) => void;
  addExpenseToJob: (jobId: string, expense: Omit<Expense, 'id' | 'jobId'>) => void;
  resolveJobRisk: (jobId: string, riskId: string, actionText: string) => void;
  addScopeChangeToJob: (
    jobId: string,
    change: { title: string; description: string; additionalCost: any; requestedBy: string }
  ) => void;
  approveScopeChange: (jobId: string, scopeId: string) => void;
  runAutopsyForJob: (jobId: string) => Promise<ProfitAutopsy | null>;
  simulations: ScenarioSimulationResult[];
  runSimulation: (input: ScenarioSimulationInput) => Promise<ScenarioSimulationResult>;
  applySimulationStrategy: (simId: string) => void;
  agentLogs: AgentRunLog[];
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  demoStep: number;
  setDemoStep: (step: number) => void;
  nextDemoStep: () => void;
  resetDemo: () => void;
  loadSampleData: () => void;
  resetToZero: () => void;
  isEvaluating: boolean;
  totalProfitAtStake: number;
  pendingDecisionsCount: number;
  
  // Theme & Dark Mode
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;

  // Auth & Role
  currentUser: User | null;
  login: (email: string, role: 'owner' | 'customer', customerId?: string, name?: string) => void;
  logout: () => void;
  quickDemoLogin: (role: 'owner' | 'customer') => void;
  register: (user: Omit<User, 'id'>) => void;
  requireAuth: (targetTab: ActiveTab) => boolean;

  // Timezone Greeting
  getGreeting: () => string;
  currentTimeString: string;

  // ERP & Webhook Integrations
  integrations: AccountingIntegrationState;
  updateIntegrationSettings: (platform: 'quickbooks' | 'xero' | 'stripe', updates: any) => void;
  webhookLogs: WebhookEventLog[];
  simulateWebhookEvent: (source: 'QuickBooks' | 'Xero' | 'Stripe', eventType: string) => void;

  // AI OCR Document Processing
  processOcrInvoice: (payload: { imageBase64?: string; mimeType?: string; sampleType?: string; rawText?: string }) => Promise<OcrExtractedInvoice | null>;

  // Subcontractor Benchmark
  benchmarkSupplier: (roleOrService: string, region?: string, quotedRate?: number) => Promise<SubcontractorBenchmarkResult | null>;
}

const MarginContext = createContext<MarginContextType | undefined>(undefined);

export const MarginProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [policy, setPolicy] = useState<BusinessPolicy>(() => {
    const saved = localStorage.getItem('margin_policy');
    return saved ? JSON.parse(saved) : INITIAL_BUSINESS_POLICY;
  });

  const [services, setServices] = useState<ServiceItem[]>(() => {
    const saved = localStorage.getItem('margin_services');
    return saved ? JSON.parse(saved) : INITIAL_SERVICES;
  });

  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('margin_customers');
    return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
  });

  const [opportunities, setOpportunities] = useState<Opportunity[]>(() => {
    const saved = localStorage.getItem('margin_opportunities');
    return saved ? JSON.parse(saved) : [];
  });

  const [quotes, setQuotes] = useState<Quote[]>(() => {
    const saved = localStorage.getItem('margin_quotes');
    return saved ? JSON.parse(saved) : [];
  });

  const [jobs, setJobs] = useState<Job[]>(() => {
    const saved = localStorage.getItem('margin_jobs');
    return saved ? JSON.parse(saved) : [];
  });

  const [simulations, setSimulations] = useState<ScenarioSimulationResult[]>(() => {
    const saved = localStorage.getItem('margin_simulations');
    return saved ? JSON.parse(saved) : INITIAL_SIMULATIONS;
  });

  const [agentLogs, setAgentLogs] = useState<AgentRunLog[]>(() => {
    const saved = localStorage.getItem('margin_agent_logs');
    return saved ? JSON.parse(saved) : INITIAL_AGENT_LOGS;
  });

  // Theme state
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('margin_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return 'dark'; // default to high-contrast sleek dark theme
  });

  // Current User
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('margin_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Active view: if user logged in, go to overview or customer_portal; else start page
  const [activeTab, setActiveTab] = useState<ActiveTab>(() => {
    const savedUser = localStorage.getItem('margin_user');
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      return parsed.role === 'customer' ? 'customer_portal' : 'overview';
    }
    return 'start';
  });

  const [activeOpportunityId, setActiveOpportunityId] = useState<string | null>('opp_flagship');
  const [activeJobId, setActiveJobId] = useState<string | null>('job_102');
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [demoStep, setDemoStep] = useState(1);

  // Timezone dynamic time string
  const [currentTimeString, setCurrentTimeString] = useState<string>('');

  // ERP & Webhook Integrations
  const [integrations, setIntegrations] = useState<AccountingIntegrationState>(() => {
    const saved = localStorage.getItem('margin_integrations');
    return saved
      ? JSON.parse(saved)
      : {
          quickbooks: {
            connected: true,
            lastSync: '5 mins ago',
            realmId: 'QBO_US_991823',
            autoPushQuotes: true,
            ingestBankFeeds: true,
            pendingInvoicesCount: 2,
          },
          xero: {
            connected: true,
            lastSync: '22 mins ago',
            tenantName: 'Margin Creative & Production Pty',
            autoReconcileBills: true,
            syncAccountsPayable: true,
          },
          stripe: {
            connected: true,
            lastSync: 'Active (Real-time)',
            accountId: 'acct_1N9x904MARGIN',
            autoGenerateDepositLinks: true,
            enforceLoadInPaymentGate: true,
            depositHoldDaysPrior: 2,
          },
        };
  });

  const [webhookLogs, setWebhookLogs] = useState<WebhookEventLog[]>(() => {
    const saved = localStorage.getItem('margin_webhook_logs');
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 'wh_101',
            source: 'Stripe',
            event: 'payment_intent.succeeded',
            payloadSummary: 'Received $2,550.00 deposit (30%) for Job #102 from Sterling & Co.',
            amount: 2550,
            jobId: 'job_102',
            status: 'PROCESSED',
            actionTaken: 'Unblocked load-in gate; updated customer payment status to DEPOSIT_CONFIRMED.',
            timestamp: '10 mins ago',
          },
          {
            id: 'wh_102',
            source: 'QuickBooks',
            event: 'bank_feed.expense_matched',
            payloadSummary: 'Direct debit $320.00 at Shell Gas & Tolls tagged to Logistics Transport.',
            amount: 320,
            jobId: 'job_101',
            status: 'PROCESSED',
            actionTaken: 'Auto-reconciled with Job #101 Transport budget. Remaining category variance: +$20.',
            timestamp: '1 hour ago',
          },
          {
            id: 'wh_103',
            source: 'Xero',
            event: 'bill.created_from_supplier',
            payloadSummary: 'Apex Rigging invoice #APX-491 logged for $1,400.00.',
            amount: 1400,
            jobId: 'job_102',
            status: 'ACTION_REQUIRED',
            actionTaken: 'Flagged: $1,400 invoice exceeds estimated rigging budget of $1,100 by $300 (+27%).',
            timestamp: '3 hours ago',
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem('margin_integrations', JSON.stringify(integrations));
  }, [integrations]);

  useEffect(() => {
    localStorage.setItem('margin_webhook_logs', JSON.stringify(webhookLogs));
  }, [webhookLogs]);

  const updateIntegrationSettings = (platform: 'quickbooks' | 'xero' | 'stripe', updates: any) => {
    setIntegrations((prev) => ({
      ...prev,
      [platform]: {
        ...prev[platform],
        ...updates,
      },
    }));
    addToast({
      type: 'success',
      title: `${platform.toUpperCase()} Settings Updated`,
      message: 'Synchronization preferences updated successfully.',
    });
  };

  const simulateWebhookEvent = (source: 'QuickBooks' | 'Xero' | 'Stripe', eventType: string) => {
    const timestamp = 'Just now';
    const newLogId = `wh_${Date.now()}`;
    let newLog: WebhookEventLog;

    if (source === 'Stripe') {
      newLog = {
        id: newLogId,
        source: 'Stripe',
        event: 'charge.captured',
        payloadSummary: 'Captured $3,200.00 Milestone Payment (50%) from Horizon Living.',
        amount: 3200,
        jobId: 'job_101',
        status: 'PROCESSED',
        actionTaken: 'Stripe payout scheduled. Deposit risk unblocked for weekend staging.',
        timestamp,
      };
      confetti({ particleCount: 35, spread: 60, origin: { y: 0.8 } });
      addToast({
        type: 'success',
        title: 'Stripe Webhook: $3,200 Payment Confirmed',
        message: 'Milestone payment auto-reconciled. Margin cash flow updated.',
      });
    } else if (source === 'QuickBooks') {
      newLog = {
        id: newLogId,
        source: 'QuickBooks',
        event: 'bill.auto_sync',
        payloadSummary: 'Synchronized $480.00 supplier invoice from Apex Logistics.',
        amount: 480,
        jobId: 'job_102',
        status: 'PROCESSED',
        actionTaken: 'Auto-ingested into Job #102 expenses. Recalculated live margin to 38.2%.',
        timestamp,
      };
      // Auto add expense to Job 102
      addExpenseToJob('job_102', {
        category: 'transport',
        description: 'Apex Logistics QBO sync (Expedited flatbed transport)',
        amount: 480,
        vendor: 'Apex Logistics',
        incurredAt: new Date().toISOString(),
      });
      addToast({
        type: 'info',
        title: 'QuickBooks Sync: $480 Expense Ingested',
        message: 'Expense added to Job #102 and live margin re-indexed.',
      });
    } else {
      newLog = {
        id: newLogId,
        source: 'Xero',
        event: 'invoice.status_update',
        payloadSummary: 'Xero marked Client Invoice #INV-8821 as PAID in full ($8,500.00).',
        amount: 8500,
        jobId: 'job_102',
        status: 'PROCESSED',
        actionTaken: 'Reconciliation locked. Revenue recorded to completed job balance ledger.',
        timestamp,
      };
      addToast({
        type: 'success',
        title: 'Xero Sync: Invoice Paid in Full',
        message: 'Commercial ledger balance marked settled.',
      });
    }

    setWebhookLogs((prev) => [newLog, ...prev]);
  };

  const processOcrInvoice = async (payload: {
    imageBase64?: string;
    mimeType?: string;
    sampleType?: string;
    rawText?: string;
  }): Promise<OcrExtractedInvoice | null> => {
    try {
      const res = await fetch('/api/ocr-invoice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const data = await res.json();
        return data.extracted || null;
      }
    } catch (err) {
      console.error('OCR Invoice error:', err);
    }
    return null;
  };

  const benchmarkSupplier = async (
    roleOrService: string,
    region: string = 'New York Metro',
    quotedRate: number = 650
  ): Promise<SubcontractorBenchmarkResult | null> => {
    try {
      const res = await fetch('/api/benchmark-supplier', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roleOrService, region, quotedRate }),
      });
      if (res.ok) {
        const data = await res.json();
        return data.benchmark || null;
      }
    } catch (err) {
      console.error('Benchmark Supplier error:', err);
    }
    return null;
  };

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTimeString(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 10000);
    return () => clearInterval(timer);
  }, []);

  // Sync theme to DOM and localStorage
  useEffect(() => {
    localStorage.setItem('margin_theme', theme);
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
  };

  // Timezone-synced greeting helper
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  // Auth methods
  const login = (email: string, role: 'owner' | 'customer', customerId?: string, name?: string) => {
    let resolvedName = name || (role === 'owner' ? 'Joan Miller' : 'Sarah Jenkins');
    let resolvedCompany = role === 'owner' ? policy.name : 'Sterling & Co';

    if (role === 'customer' && customerId) {
      const c = customers.find((cust) => cust.id === customerId);
      if (c) {
        resolvedName = c.name;
        resolvedCompany = c.company;
      }
    }

    const user: User = {
      id: `usr_${Date.now()}`,
      name: resolvedName,
      email,
      role,
      company: resolvedCompany,
      customerId: role === 'customer' ? customerId || 'cust_01' : undefined,
    };

    setCurrentUser(user);
    localStorage.setItem('margin_user', JSON.stringify(user));
    addToast({
      type: 'success',
      title: `Signed In as ${user.name}`,
      message: `Role: ${user.role === 'owner' ? 'Business Owner / Operator' : 'Client Customer'}.`,
    });

    if (user.role === 'customer') {
      setActiveTab('customer_portal');
    } else {
      setActiveTab('overview');
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('margin_user');
    setActiveTab('start');
    addToast({
      type: 'info',
      title: 'Signed Out',
      message: 'You have been safely signed out.',
    });
  };

  const quickDemoLogin = (role: 'owner' | 'customer') => {
    if (role === 'owner') {
      login('joan.miller@margin-engine.com', 'owner', undefined, 'Joan Miller');
    } else {
      login('sarah.jenkins@weddingevents.com', 'customer', 'cust_01', 'Sarah Jenkins');
    }
  };

  const register = (userData: Omit<User, 'id'>) => {
    const user: User = {
      id: `usr_${Date.now()}`,
      ...userData,
    };
    setCurrentUser(user);
    localStorage.setItem('margin_user', JSON.stringify(user));
    addToast({
      type: 'success',
      title: 'Account Created',
      message: `Welcome to MARGIN, ${user.name}!`,
    });
    if (user.role === 'customer') {
      setActiveTab('customer_portal');
    } else {
      setActiveTab('overview');
    }
  };

  const requireAuth = (targetTab: ActiveTab): boolean => {
    if (targetTab === 'start' || targetTab === 'flagship_demo' || targetTab === 'auth') {
      setActiveTab(targetTab);
      return true;
    }
    if (!currentUser) {
      addToast({
        type: 'warning',
        title: 'Sign In Required',
        message: 'Please sign in or register to access this section.',
      });
      setActiveTab('auth');
      return false;
    }
    if (currentUser.role === 'customer' && targetTab !== 'customer_portal') {
      setActiveTab('customer_portal');
      return false;
    }
    setActiveTab(targetTab);
    return true;
  };

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('margin_policy', JSON.stringify(policy));
  }, [policy]);
  useEffect(() => {
    localStorage.setItem('margin_services', JSON.stringify(services));
  }, [services]);
  useEffect(() => {
    localStorage.setItem('margin_customers', JSON.stringify(customers));
  }, [customers]);
  useEffect(() => {
    localStorage.setItem('margin_opportunities', JSON.stringify(opportunities));
  }, [opportunities]);
  useEffect(() => {
    localStorage.setItem('margin_quotes', JSON.stringify(quotes));
  }, [quotes]);
  useEffect(() => {
    localStorage.setItem('margin_jobs', JSON.stringify(jobs));
  }, [jobs]);
  useEffect(() => {
    localStorage.setItem('margin_simulations', JSON.stringify(simulations));
  }, [simulations]);
  useEffect(() => {
    localStorage.setItem('margin_agent_logs', JSON.stringify(agentLogs));
  }, [agentLogs]);

  const addToast = (toast: Omit<Toast, 'id'>) => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const updatePolicy = (updates: Partial<BusinessPolicy>) => {
    setPolicy((prev) => ({ ...prev, ...updates }));
  };

  const addService = (service: Omit<ServiceItem, 'id'>) => {
    const newService: ServiceItem = {
      ...service,
      id: `svc_${Date.now()}`,
    };
    setServices((prev) => [...prev, newService]);
    addToast({
      type: 'success',
      title: 'Service Added',
      message: `${newService.name} is now available in your catalog.`,
    });
  };

  const updateService = (id: string, updates: Partial<ServiceItem>) => {
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  };

  const updateServicePrice = (id: string, newPrice: number) => {
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, basePrice: newPrice } : s)));
    addToast({
      type: 'success',
      title: 'Service Pricing Updated',
      message: `Updated baseline catalog rate.`,
    });
  };

  const addCustomer = (customer: Omit<Customer, 'id' | 'totalSpend' | 'jobsCompleted' | 'averageMargin'>) => {
    const newCustomer: Customer = {
      ...customer,
      id: `cust_${Date.now()}`,
      totalSpend: 0,
      jobsCompleted: 0,
      averageMargin: policy.minimumMarginPercent,
    };
    setCustomers((prev) => [...prev, newCustomer]);
  };

  const evaluateOpportunity = async (oppId: string): Promise<AIDecisionOutput | null> => {
    const opp = opportunities.find((o) => o.id === oppId);
    if (!opp) return null;

    setIsEvaluating(true);
    const start = performance.now();

    try {
      const response = await fetch('/api/evaluate-opportunity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          opportunity: opp,
          policy,
          customer: customers.find((c) => c.id === opp.customerId),
        }),
      });

      let decisionOutput: AIDecisionOutput;

      if (response.ok) {
        const data = await response.json();
        decisionOutput = data.decision;
      } else {
        const hardEconomics = calculateJobEconomics(
          opp.customerBudget,
          opp.economics,
          policy.minimumMarginPercent
        );
        const isUnderMargin = hardEconomics.marginPercent < policy.minimumMarginPercent;
        decisionOutput = {
          decision: isUnderMargin ? 'NEGOTIATE' : 'ACCEPT',
          recommendedPrice: isUnderMargin ? hardEconomics.minimumProfitablePrice : opp.customerBudget,
          confidence: 0.92,
          headline: isUnderMargin
            ? `Margin Deficit Detected: Recommend Counter-Offer at ${Math.round(hardEconomics.minimumProfitablePrice)}`
            : `Profitable Commercial Opportunity: Margin is ${hardEconomics.marginPercent}%`,
          summary: isUnderMargin
            ? `Customer budget of ${opp.customerBudget} yields an unacceptable ${hardEconomics.marginPercent}% margin (policy minimum is ${policy.minimumMarginPercent}%). Minimum profitable threshold is ${Math.round(hardEconomics.minimumProfitablePrice)}.`
            : `Opportunity meets commercial margin requirements with strong return potential.`,
          reasoning: [
            `Deterministic hard cost is ${hardEconomics.totalCost}.`,
            `Achieving the ${policy.minimumMarginPercent}% business target requires at least ${Math.round(hardEconomics.minimumProfitablePrice)}.`,
            opp.capacityAvailable
              ? 'Crew capacity is available on requested date.'
              : 'Calendar capacity is constrained; requires premium rate.',
          ],
          risks: isUnderMargin
            ? [
                {
                  category: 'MARGIN',
                  severity: 'HIGH',
                  description: 'Accepting at current budget locks schedule at below-cost contribution.',
                },
              ]
            : [],
          recommendedAction: isUnderMargin
            ? 'Counter-offer with price uplift or scope substitution'
            : 'Issue proposal at standard pricing',
          counterOfferStrategy: isUnderMargin
            ? {
                tactics: [
                  `Anchor to standard tier price at ${Math.round(hardEconomics.minimumProfitablePrice * 1.05)}.`,
                  `Offer scope substitution if client cannot increase budget.`,
                  `Require ${policy.minimumDepositPercent}% deposit upfront to secure date.`,
                ],
                suggestedEmailDraft: `Hi ${opp.customerName},\n\nThank you for reaching out regarding the ${opp.title}. We would love to handle your production.\n\nTo ensure our full standard of carpentry, lighting, and dedicated crew, our comprehensive package for this scope is ${Math.round(hardEconomics.minimumProfitablePrice * 1.05)}.\n\nIf you prefer to remain closer to your ${opp.customerBudget} budget, we can substitute specialty floral elements while keeping full staging intact.\n\nLet me know which option works best for your schedule!`,
              }
            : undefined,
          requiresApproval: true,
          actionRiskLevel: isUnderMargin ? 'HUMAN_APPROVAL_REQUIRED' : 'SAFE_AUTOMATION',
        };
      }

      const durationMs = Math.round(performance.now() - start);

      setOpportunities((prev) =>
        prev.map((o) => (o.id === oppId ? { ...o, decision: decisionOutput, status: 'evaluated' } : o))
      );

      const newLog: AgentRunLog = {
        id: `log_${Date.now()}`,
        agentName: 'PRISM',
        eventType: 'OPPORTUNITY_EVALUATION',
        entityType: 'OPPORTUNITY',
        entityId: oppId,
        inputSummary: `Evaluated ${opp.title} ($${opp.customerBudget} budget, $${opp.economics.totalCost} cost)`,
        outputSummary: `Recommended ${decisionOutput.decision} at $${decisionOutput.recommendedPrice} (Confidence ${Math.round(decisionOutput.confidence * 100)}%)`,
        decision: decisionOutput.decision,
        confidence: decisionOutput.confidence,
        requiresApproval: decisionOutput.requiresApproval,
        durationMs,
        createdAt: new Date().toISOString(),
      };
      setAgentLogs((prev) => [newLog, ...prev]);

      return decisionOutput;
    } catch (err) {
      console.error('Failed to evaluate opportunity:', err);
      return null;
    } finally {
      setIsEvaluating(false);
    }
  };

  const addOpportunity = async (oppData: Partial<Opportunity>): Promise<string> => {
    const oppId = `opp_${Date.now()}`;
    const budget = oppData.customerBudget || 5000;
    const costBreakdown = oppData.costBreakdown || {
      materials: Math.round(budget * 0.35),
      labour: Math.round(budget * 0.25),
      transport: Math.round(budget * 0.08),
      suppliers: Math.round(budget * 0.12),
      other: Math.round(budget * 0.05),
    };

    const hardEconomics = calculateJobEconomics(budget, costBreakdown, policy.minimumMarginPercent);

    const customer = customers.find((c) => c.id === oppData.customerId) || customers[0];
    const service = services.find((s) => s.id === oppData.serviceId) || services[0];

    const newOpp: Opportunity = {
      id: oppId,
      customerId: customer.id,
      customerName: customer.name,
      serviceId: service.id,
      serviceName: service.name,
      title: oppData.title || `${service.name} for ${customer.name}`,
      requestedDate: oppData.requestedDate || new Date(Date.now() + 86400000 * 14).toISOString().split('T')[0],
      customerBudget: budget,
      scopeDescription: oppData.scopeDescription || service.description,
      costBreakdown,
      capacityAvailable: oppData.capacityAvailable ?? true,
      economics: hardEconomics,
      status: 'new',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setOpportunities((prev) => [newOpp, ...prev]);
    setActiveOpportunityId(oppId);

    addToast({
      type: 'info',
      title: 'Enquiry Registered',
      message: `MARGIN is calculating deterministic economics and evaluating with PRISM...`,
    });

    evaluateOpportunity(oppId);
    return oppId;
  };

  const createQuoteFromOpportunity = (oppId: string, customPrice?: number): Quote => {
    const opp = opportunities.find((o) => o.id === oppId);
    if (!opp) throw new Error('Opportunity not found');

    const finalAmount = customPrice || opp.decision?.recommendedPrice || opp.customerBudget;
    const totalCost = opp.economics.totalCost;
    const marginAtQuotedPrice = Math.round(((finalAmount - totalCost) / finalAmount) * 1000) / 10;

    const quoteId = `qt_${Date.now()}`;
    const newQuote: Quote = {
      id: quoteId,
      opportunityId: opp.id,
      customerId: opp.customerId,
      customerName: opp.customerName,
      title: opp.title,
      items: [
        {
          description: `${opp.serviceName} - Core Architectural & Fabrication Staging`,
          quantity: 1,
          unitPrice: Math.round(finalAmount * 0.65),
          total: Math.round(finalAmount * 0.65),
        },
        {
          description: 'Technical Crew, Rigging & On-Site Operational Execution',
          quantity: 1,
          unitPrice: Math.round(finalAmount * 0.35),
          total: Math.round(finalAmount * 0.35),
        },
      ],
      subtotal: finalAmount,
      discountPercent: 0,
      totalAmount: finalAmount,
      depositRequired: Math.round(finalAmount * (policy.minimumDepositPercent / 100)),
      paymentTermsDays: policy.paymentTermsDays,
      validUntilDate: new Date(Date.now() + 86400000 * 14).toISOString().split('T')[0],
      status: 'pending_approval',
      generatedAt: new Date().toISOString(),
      marginAtQuotedPrice,
    };

    setQuotes((prev) => [newQuote, ...prev]);
    setOpportunities((prev) =>
      prev.map((o) => (o.id === oppId ? { ...o, status: 'quoted', quoteId } : o))
    );

    addToast({
      type: 'success',
      title: 'Quote Generated',
      message: `Commercial proposal for $${finalAmount.toLocaleString()} generated with ${marginAtQuotedPrice}% margin protection.`,
    });

    return newQuote;
  };

  const approveQuote = (quoteId: string) => {
    setQuotes((prev) =>
      prev.map((q) => (q.id === quoteId ? { ...q, status: 'sent', approvedAt: new Date().toISOString() } : q))
    );
    addToast({
      type: 'success',
      title: 'Quote Approved & Dispatched',
      message: `Commercial proposal transmitted to client with standard terms.`,
    });
    confetti({ particleCount: 50, spread: 60 });
  };

  const convertQuoteToJob = (quoteId: string): string => {
    const quote = quotes.find((q) => q.id === quoteId);
    if (!quote) throw new Error('Quote not found');

    const opp = opportunities.find((o) => o.id === quote.opportunityId);

    const plannedCosts = opp?.economics || {
      materials: Math.round(quote.totalAmount * 0.35),
      labour: Math.round(quote.totalAmount * 0.25),
      transport: Math.round(quote.totalAmount * 0.08),
      suppliers: Math.round(quote.totalAmount * 0.12),
      other: Math.round(quote.totalAmount * 0.05),
    };

    const estimatedTotalCost = (Object.values(plannedCosts) as number[]).reduce((a: number, b: number) => a + b, 0);

    const newJobId = `job_${Date.now()}`;
    const newJob: Job = {
      id: newJobId,
      opportunityId: opp?.id,
      customerId: quote.customerId,
      customerName: quote.customerName,
      title: quote.title,
      status: 'in_progress',
      revenue: quote.totalAmount,
      estimatedCost: estimatedTotalCost,
      actualCost: Math.round(estimatedTotalCost * 0.2),
      projectedProfit: quote.totalAmount - estimatedTotalCost,
      projectedMargin: quote.marginAtQuotedPrice,
      scheduledStart: opp?.requestedDate ? `${opp.requestedDate}T08:00:00Z` : new Date().toISOString(),
      scheduledEnd: opp?.requestedDate ? `${opp.requestedDate}T22:00:00Z` : new Date().toISOString(),
      costBreakdownPlanned: plannedCosts,
      expenses: [
        {
          id: `exp_${Date.now()}`,
          jobId: newJobId,
          category: 'materials',
          description: 'Initial timber, framing & fabric commitment',
          amount: Math.round(plannedCosts.materials * 0.4),
          incurredAt: new Date().toISOString(),
          plannedAmount: plannedCosts.materials,
          variance: 0,
        },
      ],
      scopeChanges: [],
      activeRisks: [],
      createdAt: new Date().toISOString(),
    };

    setJobs((prev) => [newJob, ...prev]);
    setQuotes((prev) => prev.map((q) => (q.id === quoteId ? { ...q, status: 'accepted' } : q)));
    if (opp) {
      setOpportunities((prev) => prev.map((o) => (o.id === opp.id ? { ...o, status: 'converted' } : o)));
    }

    setActiveJobId(newJobId);
    return newJobId;
  };

  const addExpenseToJob = (jobId: string, expenseData: Omit<Expense, 'id' | 'jobId'>) => {
    const job = jobs.find((j) => j.id === jobId);
    if (!job) return;

    const expenseId = `exp_${Date.now()}`;
    const plannedForCategory = job.costBreakdownPlanned[expenseData.category] || 1000;
    const currentCategorySpent = job.expenses
      .filter((e) => e.category === expenseData.category)
      .reduce((sum, e) => sum + e.amount, 0);

    const projectedCategoryTotal = currentCategorySpent + expenseData.amount;
    const variance = Math.max(0, projectedCategoryTotal - plannedForCategory);

    const newExpense: Expense = {
      ...expenseData,
      id: expenseId,
      jobId,
      plannedAmount: plannedForCategory,
      variance,
    };

    const newActualCost = job.actualCost + expenseData.amount;
    const newProjectedProfit = job.revenue - newActualCost;
    const newProjectedMargin = Math.round((newProjectedProfit / job.revenue) * 1000) / 10;

    let updatedRisks = [...job.activeRisks];
    let newStatus = job.status;

    if (variance > 100 || newProjectedMargin < policy.minimumMarginPercent) {
      newStatus = 'risk_detected';
      const riskId = `risk_${Date.now()}`;
      updatedRisks.push({
        id: riskId,
        title: `Margin Degradation in ${expenseData.category.toUpperCase()}`,
        severity: newProjectedMargin < policy.minimumMarginPercent ? 'HIGH' : 'MEDIUM',
        detectedAt: new Date().toISOString(),
        potentialLoss: variance || Math.round(job.revenue * 0.05),
        recommendedIntervention: `Switch remaining ${expenseData.category} orders to vetted alternate vendor 'Verdant Wholesale' to recover $310.`,
        requiresApproval: true,
        status: 'active',
      });

      const log: AgentRunLog = {
        id: `log_${Date.now()}`,
        agentName: 'SENTINEL',
        eventType: 'MARGIN_SURGE_DETECTED',
        entityType: 'EXPENSE',
        entityId: expenseId,
        inputSummary: `Logged $${expenseData.amount} in ${expenseData.category} for ${job.title}`,
        outputSummary: `Triggered Sentinel alert: Projected margin dropped to ${newProjectedMargin}% (below policy min ${policy.minimumMarginPercent}%)`,
        decision: 'ESCALATE',
        confidence: 0.96,
        requiresApproval: true,
        durationMs: 48,
        createdAt: new Date().toISOString(),
      };
      setAgentLogs((prev) => [log, ...prev]);

      addToast({
        type: 'warning',
        title: 'Sentinel Risk Alert',
        message: `Expense variance detected on ${job.title}. Margin dropped to ${newProjectedMargin}%.`,
      });
    }

    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? {
              ...j,
              actualCost: newActualCost,
              projectedProfit: newProjectedProfit,
              projectedMargin: newProjectedMargin,
              status: newStatus,
              expenses: [...j.expenses, newExpense],
              activeRisks: updatedRisks,
            }
          : j
      )
    );
  };

  const resolveJobRisk = (jobId: string, riskId: string, actionText: string) => {
    setJobs((prev) =>
      prev.map((j) => {
        if (j.id !== jobId) return j;
        const updatedRisks = j.activeRisks.map((r) => (r.id === riskId ? { ...r, status: 'mitigated' as const } : r));
        const allMitigated = updatedRisks.every((r) => r.status === 'mitigated');
        return {
          ...j,
          status: allMitigated ? 'in_progress' : j.status,
          activeRisks: updatedRisks,
        };
      })
    );

    addToast({
      type: 'success',
      title: 'Risk Mitigated',
      message: `Executed: ${actionText}`,
    });
    confetti({ particleCount: 40 });
  };

  const addScopeChangeToJob = (
    jobId: string,
    changeData: { title: string; description: string; additionalCost: any; requestedBy: string }
  ) => {
    const job = jobs.find((j) => j.id === jobId);
    if (!job) return;

    const calc = calculateScopeChange(changeData.additionalCost, policy.minimumMarginPercent);
    const scopeId = `scope_${Date.now()}`;

    const newScopeChange: ScopeChange = {
      id: scopeId,
      jobId,
      title: changeData.title,
      description: changeData.description,
      requestedBy: changeData.requestedBy,
      additionalCost: changeData.additionalCost,
      totalIncrementalCost: calc.totalIncrementalCost,
      minimumAcceptablePrice: calc.minimumAcceptablePrice,
      recommendedPrice: calc.recommendedPrice,
      quotedPrice: calc.recommendedPrice,
      status: 'detected',
      createdAt: new Date().toISOString(),
    };

    setJobs((prev) =>
      prev.map((j) => (j.id === jobId ? { ...j, scopeChanges: [...j.scopeChanges, newScopeChange] } : j))
    );

    addToast({
      type: 'info',
      title: 'Scope Change Analyzed',
      message: `Incremental cost: $${calc.totalIncrementalCost}. Recommended price: $${calc.recommendedPrice}.`,
    });
  };

  const approveScopeChange = (jobId: string, scopeId: string) => {
    setJobs((prev) =>
      prev.map((j) => {
        if (j.id !== jobId) return j;
        const sc = j.scopeChanges.find((s) => s.id === scopeId);
        if (!sc) return j;

        const newRevenue = j.revenue + sc.recommendedPrice;
        const newEstimatedCost = j.estimatedCost + sc.totalIncrementalCost;
        const newProjectedProfit = newRevenue - (j.actualCost + sc.totalIncrementalCost);
        const newProjectedMargin = Math.round((newProjectedProfit / newRevenue) * 1000) / 10;

        return {
          ...j,
          revenue: newRevenue,
          estimatedCost: newEstimatedCost,
          projectedProfit: newProjectedProfit,
          projectedMargin: newProjectedMargin,
          scopeChanges: j.scopeChanges.map((s) =>
            s.id === scopeId ? { ...s, status: 'approved_by_owner' as const, approvedPrice: sc.recommendedPrice } : s
          ),
        };
      })
    );

    addToast({
      type: 'success',
      title: 'Scope Change Approved',
      message: `Contract updated. Revenue and margin benchmarks adjusted.`,
    });
    confetti({ particleCount: 35 });
  };

  const [autopsies, setAutopsies] = useState<ProfitAutopsy[]>(() => {
    return [
      {
        id: 'auto_101',
        jobId: 'job_101',
        jobTitle: 'Downtown Civic Center Stage Build',
        customerName: 'TechVision Expo',
        dateCompleted: '2026-08-10',
        predictedProfit: 2300,
        actualProfit: 1610,
        varianceAmount: -690,
        variancePercent: -30.0,
        predictedMarginPercent: 35.4,
        actualMarginPercent: 24.8,
        rootCauses: [
          {
            factor: 'Transport Hoist & Rigging Surcharge',
            amount: 120,
            category: 'transport',
            description: 'Venue lacked standard ground freight access; required specialized hoist.',
          },
          {
            factor: 'Teardown Crew Overtime (Late Venue Access)',
            amount: 350,
            category: 'labour',
            description: 'Keynote ran 2 hours over schedule, pushing teardown past midnight double-time.',
          },
          {
            factor: 'Unpriced Scope Addition (4 Extra Monitors)',
            amount: 220,
            category: 'materials',
            description: 'Client verbal request on-site without logged change order.',
          },
        ],
        lessonsLearned: [
          'Mandate formal electronic change order signatures before dispatching secondary hardware.',
          'Add 15% freight surcharge for multi-level civic venues.',
        ],
        policyUpdatesSuggested: [
          'Update baseline staging setup time from 4 hrs to 6 hrs for Civic Center.',
          'Enforce $450/hr penalty clause for venue teardown holds exceeding 90 minutes.',
        ],
      },
    ];
  });

  const runAutopsyForJob = async (jobId: string): Promise<ProfitAutopsy | null> => {
    const job = jobs.find((j) => j.id === jobId);
    if (!job) return null;

    const start = performance.now();
    const predictedProfit = job.revenue - job.estimatedCost;
    const actualProfit = job.revenue - job.actualCost;
    const varianceAmount = actualProfit - predictedProfit;
    const variancePercent = predictedProfit !== 0 ? Math.round((varianceAmount / predictedProfit) * 1000) / 10 : 0;

    let autopsyData: ProfitAutopsy;

    try {
      const response = await fetch('/api/run-autopsy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ job, policy }),
      });

      if (response.ok) {
        const data = await response.json();
        autopsyData = data.autopsy;
      } else {
        autopsyData = {
          id: `auto_${Date.now()}`,
          jobId: job.id,
          jobTitle: job.title,
          customerName: job.customerName,
          dateCompleted: new Date().toISOString().split('T')[0],
          predictedProfit,
          actualProfit,
          varianceAmount,
          variancePercent,
          predictedMarginPercent: Math.round((predictedProfit / job.revenue) * 1000) / 10,
          actualMarginPercent: Math.round((actualProfit / job.revenue) * 1000) / 10,
          rootCauses: [
            {
              factor: 'Specialty Neon Glass Surcharge',
              amount: 340,
              category: 'suppliers',
              description: 'Unexpected vendor rate bump mid-production.',
            },
            {
              factor: 'Rigging Crew Extended Teardown',
              amount: 150,
              category: 'labour',
              description: 'Extended load-out schedule due to freight elevator queue.',
            },
          ],
          lessonsLearned: [
            'Lock fixed quotes with glass vendor 14 days prior to delivery.',
            'Incorporate $200 contingency into future retail staging proposals.',
          ],
          policyUpdatesSuggested: [
            'Update minimum lead time for custom glass bending from 5 to 10 days.',
          ],
        };
      }

      setAutopsies((prev) => [autopsyData, ...prev]);
      setJobs((prev) => prev.map((j) => (j.id === jobId ? { ...j, status: 'completed' } : j)));

      const newLog: AgentRunLog = {
        id: `log_${Date.now()}`,
        agentName: 'LEARNER',
        eventType: 'PROFIT_AUTOPSY_RUN',
        entityType: 'JOB',
        entityId: jobId,
        inputSummary: `Conducted post-job profit autopsy for ${job.title}`,
        outputSummary: `Discovered $${Math.abs(varianceAmount)} variance. Injected 2 learned safeguards into business memory.`,
        durationMs: Math.round(performance.now() - start),
        requiresApproval: false,
        createdAt: new Date().toISOString(),
      };
      setAgentLogs((prev) => [newLog, ...prev]);

      addToast({
        type: 'success',
        title: 'Profit Autopsy Complete',
        message: `Calculated root-cause variance and updated business memory.`,
      });

      return autopsyData;
    } catch (err) {
      console.error('Failed to run autopsy:', err);
      return null;
    }
  };

  const runSimulation = async (input: ScenarioSimulationInput): Promise<ScenarioSimulationResult> => {
    const start = performance.now();

    try {
      const response = await fetch('/api/simulate-scenario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input, policy, services, jobs }),
      });

      let simResult: ScenarioSimulationResult;

      if (response.ok) {
        const data = await response.json();
        simResult = data.simulation;
      } else {
        const priceAdj = input.priceAdjustmentPercent || 0;
        const costInfl = input.costInflationPercent || 0;
        const netContributionDelta = Math.round((priceAdj * 1.4 - costInfl * 0.9) * 10) / 10;
        const convDelta = Math.round((-priceAdj * 0.3) * 10) / 10;
        const revDelta = Math.round((priceAdj * 0.8) * 10) / 10;

        simResult = {
          id: `sim_${Date.now()}`,
          title: input.title,
          priceAdjustmentPercent: priceAdj,
          costInflationPercent: costInfl,
          projectedRevenueDeltaPercent: revDelta,
          projectedConversionDeltaPercent: convDelta,
          projectedContributionDeltaPercent: netContributionDelta,
          capacityUtilisationDeltaPercent: Math.round(convDelta * 0.5 * 10) / 10,
          overallImpact: netContributionDelta >= 0 ? 'POSITIVE' : 'NEGATIVE',
          summary: `Increasing prices by ${priceAdj}% while absorbing ${costInfl}% inflation yields a net contribution growth of ${netContributionDelta}% across your staging pipeline.`,
          recommendations: [
            `Increase premium custom staging services by ${priceAdj}%.`,
            `Maintain standard entry packages at current prices to preserve volume.`,
            `Require 30-day price locks from primary timber & hardware distributors.`,
          ],
          actionPlan: [
            'Update baseline service catalog prices.',
            'Apply automatic 10% counter-offer uplift on all incoming high-capacity quotes.',
          ],
          applied: false,
          createdAt: new Date().toISOString(),
        };
      }

      setSimulations((prev) => [simResult, ...prev]);

      const newLog: AgentRunLog = {
        id: `log_${Date.now()}`,
        agentName: 'SIMULATOR',
        eventType: 'SCENARIO_SIMULATION',
        entityType: 'SIMULATION',
        entityId: simResult.id,
        inputSummary: `Ran scenario: ${input.title}`,
        outputSummary: `Projected Contribution: ${simResult.projectedContributionDeltaPercent > 0 ? '+' : ''}${simResult.projectedContributionDeltaPercent}% (${simResult.overallImpact})`,
        durationMs: Math.round(performance.now() - start),
        requiresApproval: false,
        createdAt: new Date().toISOString(),
      };
      setAgentLogs((prev) => [newLog, ...prev]);

      addToast({
        type: 'success',
        title: 'Scenario Modeled',
        message: `Projected contribution: ${simResult.projectedContributionDeltaPercent > 0 ? '+' : ''}${simResult.projectedContributionDeltaPercent}%.`,
      });

      return simResult;
    } catch (err) {
      console.error('Failed to run simulation:', err);
      throw err;
    }
  };

  const applySimulationStrategy = (simId: string) => {
    const sim = simulations.find((s) => s.id === simId);
    if (!sim) return;

    if (sim.priceAdjustmentPercent && sim.priceAdjustmentPercent !== 0) {
      const multiplier = 1 + sim.priceAdjustmentPercent / 100;
      setServices((prev) =>
        prev.map((s) => ({
          ...s,
          basePrice: Math.round(s.basePrice * multiplier),
        }))
      );
    }

    setSimulations((prev) =>
      prev.map((s) => (s.id === simId ? { ...s, applied: true } : s))
    );

    addToast({
      type: 'success',
      title: 'Strategy Deployed',
      message: `New catalog pricing applied across all active services.`,
    });
    confetti({ particleCount: 60 });
  };

  const nextDemoStep = () => {
    setDemoStep((prev) => Math.min(prev + 1, 6));
  };

  const resetDemo = () => {
    setDemoStep(1);
    addToast({
      type: 'info',
      title: 'Flagship Demo Reset',
      message: 'Demo flow reset to Step 1.',
    });
  };

  const loadSampleData = () => {
    setOpportunities(INITIAL_OPPORTUNITIES);
    setJobs(INITIAL_JOBS);
    setQuotes([
      {
        id: 'qt_101',
        opportunityId: 'opp_02',
        customerId: 'cust_04',
        customerName: 'David Sterling',
        title: 'Sterling Fall Gala Stage & Lighting',
        items: [
          {
            description: 'Acoustic Backdrops & Modular Stage Framing',
            quantity: 1,
            unitPrice: 4200,
            total: 4200,
          },
          {
            description: 'VIP Lighting Architecture & Wireless Pinspots',
            quantity: 1,
            unitPrice: 2800,
            total: 2800,
          },
          {
            description: 'On-site Lead Sound & AV Technician Crew (16 hrs)',
            quantity: 1,
            unitPrice: 1500,
            total: 1500,
          },
        ],
        subtotal: 8500,
        discountPercent: 0,
        totalAmount: 8500,
        depositRequired: 2550,
        paymentTermsDays: 7,
        validUntilDate: '2026-09-15',
        status: 'sent',
        generatedAt: '2026-08-15T10:00:00Z',
        marginAtQuotedPrice: 41.4,
      },
    ]);
    addToast({
      type: 'success',
      title: 'Sample Data Loaded',
      message: 'Demo commercial opportunities, quotes, and active jobs are now active.',
    });
  };

  const resetToZero = () => {
    setOpportunities([]);
    setQuotes([]);
    setJobs([]);
    localStorage.removeItem('margin_opportunities');
    localStorage.removeItem('margin_quotes');
    localStorage.removeItem('margin_jobs');
    addToast({
      type: 'info',
      title: 'Workspace Reset to 0',
      message: 'All commercial enquiries, quotes, and active jobs have been set to 0.',
    });
  };

  const totalProfitAtStake =
    jobs.reduce((acc, j) => {
      const margin = j.contractPrice - j.actualCost;
      return acc + (margin > 0 ? margin : 0);
    }, 0) +
    quotes.reduce((acc, q) => {
      return acc + (q.estimatedProfit || 0);
    }, 0);

  const pendingDecisionsCount =
    opportunities.filter((o) => o.status === 'evaluated' && o.decision?.requiresApproval).length +
    jobs.filter((j) => j.activeRisks.some((r) => r.status === 'active' && r.requiresApproval)).length +
    quotes.filter((q) => q.status === 'pending_approval').length;

  return (
    <MarginContext.Provider
      value={{
        policy,
        updatePolicy,
        services,
        addService,
        updateService,
        customers,
        addCustomer,
        opportunities,
        activeOpportunityId,
        setActiveOpportunityId,
        addOpportunity,
        evaluateOpportunity,
        quotes,
        createQuoteFromOpportunity,
        approveQuote,
        convertQuoteToJob,
        jobs,
        activeJobId,
        setActiveJobId,
        addExpenseToJob,
        resolveJobRisk,
        addScopeChangeToJob,
        approveScopeChange,
        runAutopsyForJob,
        simulations,
        runSimulation,
        applySimulationStrategy,
        agentLogs,
        activeTab,
        setActiveTab,
        toasts,
        addToast,
        removeToast,
        demoStep,
        setDemoStep,
        nextDemoStep,
        resetDemo,
        loadSampleData,
        resetToZero,
        isEvaluating,
        totalProfitAtStake,
        pendingDecisionsCount,
        theme,
        toggleTheme,
        setTheme,
        currentUser,
        login,
        logout,
        quickDemoLogin,
        register,
        requireAuth,
        getGreeting,
        currentTimeString,
        integrations,
        updateIntegrationSettings,
        webhookLogs,
        simulateWebhookEvent,
        processOcrInvoice,
        benchmarkSupplier,
      }}
    >
      {children}
    </MarginContext.Provider>
  );
};

export const useMargin = () => {
  const context = useContext(MarginContext);
  if (!context) {
    throw new Error('useMargin must be used within a MarginProvider');
  }
  return context;
};
