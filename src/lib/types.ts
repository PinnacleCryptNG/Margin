export type Role = 'owner' | 'customer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  customerId?: string;
  companyName?: string;
  company?: string;
}

export type DecisionType = 'ACCEPT' | 'REJECT' | 'NEGOTIATE' | 'INTERVENE' | 'ESCALATE' | 'MONITOR';

export type ActionRiskLevel =
  | 'SAFE_AUTOMATION'
  | 'ASSISTED_REVIEW'
  | 'HUMAN_APPROVAL_REQUIRED'
  | 'HIGH'
  | 'MEDIUM'
  | 'LOW';

export type AgentName =
  | 'PRISM'
  | 'SENTINEL'
  | 'COLLECTOR'
  | 'LEARNER'
  | 'SCOUT'
  | 'SIMULATOR'
  | 'EXECUTIVE';

export interface CommercialPolicy {
  id: string;
  name: string;
  industry?: string;
  minimumMarginPercent: number;
  minimumDepositPercent: number;
  defaultPaymentTermsDays?: number;
  paymentTermsDays?: number;
  targetHourlyRate?: number;
  maxCapacityJobsPerWeek?: number;
  currentWeekBookings?: number;
  overdueGraceDays?: number;
  riskThresholdAmount?: number;
  autoApproveSafeMarginThreshold?: number;
  currency: string;
}

export type BusinessPolicy = CommercialPolicy;

export interface ExecutiveBriefing {
  id: string;
  date: string;
  greeting: string;
  urgentDecisionsCount: number;
  totalProfitAtStake: number;
  flagshipOpportunityId?: string;
  criticalAlertJobId?: string;
}

export interface Customer {
  id: string;
  name: string;
  companyName?: string;
  company?: string;
  email: string;
  phone: string;
  tier: 'VIP' | 'Standard' | 'HighRisk' | 'Corporate' | 'Price Sensitive';
  paymentPunctualityScore?: number; // 0 - 100
  paymentReliability?: 'High' | 'Medium' | 'Low' | string;
  totalLifetimeRevenue?: number;
  totalLifetimeProfit?: number;
  averageMarginPercent?: number;
  averageMargin?: number;
  totalSpend?: number;
  jobsCompleted?: number;
  notes: string;
  status?: 'active' | 'inactive';
}

export interface ServiceItem {
  id: string;
  name: string;
  category:
    | 'Stage Design'
    | 'Lighting'
    | 'Floral'
    | 'Carpentry'
    | 'AV'
    | 'Custom'
    | 'Weddings & Celebrations'
    | 'Corporate Events'
    | 'Commercial Interiors'
    | 'Gala & Hospitality';
  description: string;
  basePrice?: number;
  estimatedHours?: number;
  minimumMargin?: number;
  defaultCostBreakdown?: CostBreakdown;
  baselineUnitCost?: number;
  suggestedMarkupPercent?: number;
  minimumBillableHours?: number;
  hourlyLabourRate?: number;
  materialsCostEstimate?: number;
  supplierCostEstimate?: number;
  transportCostEstimate?: number;
  unit?: string;
  isActive?: boolean;
}

export interface CostBreakdown {
  materials: number;
  labour: number;
  transport: number;
  suppliers: number;
  other: number;
}

export interface EconomicsResult {
  revenue: number;
  materials: number;
  labour: number;
  transport: number;
  suppliers: number;
  other: number;
  totalCost: number;
  profit: number;
  marginPercent: number;
  minimumProfitablePrice: number;
  suggestedNegotiationPrice: number;
}

export interface AIDecisionOutput {
  decision: DecisionType;
  confidence: number;
  headline: string;
  summary: string;
  reasoning: string[];
  risks: {
    category: 'MARGIN' | 'CAPACITY' | 'PAYMENT' | 'SCOPE' | 'SUPPLIER';
    severity: 'LOW' | 'MEDIUM' | 'HIGH';
    description: string;
  }[];
  recommendedAction: string;
  recommendedPrice: number;
  counterOfferStrategy?: {
    tactics: string[];
    suggestedEmailDraft?: string;
    tradeoffsToOffer?: string[];
  };
  requiresApproval: boolean;
  actionRiskLevel: ActionRiskLevel;
}

export interface Opportunity {
  id: string;
  title: string;
  customerId: string;
  customerName: string;
  serviceId: string;
  serviceName: string;
  requestedDate: string;
  customerBudget: number;
  status: 'new' | 'evaluated' | 'quoted' | 'accepted' | 'rejected' | 'converted';
  scopeDescription: string;
  costBreakdown: CostBreakdown;
  capacityAvailable: boolean;
  economics: EconomicsResult;
  decision?: AIDecisionOutput;
  quoteId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Quote {
  id: string;
  opportunityId: string;
  customerId: string;
  customerName: string;
  title: string;
  items: {
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }[];
  subtotal: number;
  discountPercent: number;
  totalAmount: number;
  depositRequired: number;
  paymentTermsDays: number;
  validUntilDate: string;
  status: 'draft' | 'pending_approval' | 'sent' | 'accepted' | 'declined';
  generatedAt: string;
  approvedAt?: string;
  marginAtQuotedPrice: number;
}

export interface Expense {
  id: string;
  jobId: string;
  category: 'materials' | 'labour' | 'transport' | 'suppliers' | 'other';
  description: string;
  amount: number;
  vendor?: string;
  incurredAt: string;
  plannedAmount?: number;
  variance?: number;
}

export interface ScopeChange {
  id: string;
  jobId: string;
  title: string;
  requestedBy: string;
  description: string;
  additionalCost: CostBreakdown;
  totalIncrementalCost: number;
  minimumAcceptablePrice: number;
  recommendedPrice: number;
  quotedPrice: number;
  status: 'detected' | 'drafted' | 'approved_by_owner' | 'accepted_by_client' | 'rejected';
  createdAt: string;
  approvedAt?: string;
}

export interface Job {
  id: string;
  opportunityId?: string;
  customerId: string;
  customerName: string;
  title: string;
  status: 'planned' | 'in_progress' | 'risk_detected' | 'completed' | 'cancelled';
  revenue: number;
  estimatedCost: number;
  actualCost: number;
  projectedProfit: number;
  projectedMargin: number;
  scheduledStart: string;
  scheduledEnd: string;
  costBreakdownPlanned: CostBreakdown;
  expenses: Expense[];
  scopeChanges: ScopeChange[];
  activeRisks: {
    id: string;
    type: 'MARGIN_LEAKAGE' | 'SUPPLIER_INCREASE' | 'CAPACITY_CONFLICT' | 'PAYMENT_DELAY' | 'SCOPE_CREEP';
    severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    title: string;
    impactAmount: number;
    recommendedIntervention: string;
    status: 'active' | 'resolved' | 'dismissed';
    requiresApproval: boolean;
  }[];
  autopsy?: ProfitAutopsy;
  createdAt: string;
}

export interface ProfitAutopsy {
  id?: string;
  jobId: string;
  jobTitle: string;
  customerName?: string;
  dateCompleted?: string;
  completedAt?: string;
  predictedRevenue?: number;
  actualRevenue?: number;
  predictedCost?: number;
  actualCost?: number;
  predictedProfit: number;
  actualProfit: number;
  varianceAmount?: number;
  variancePercent?: number;
  varianceProfit?: number;
  predictedMarginPercent: number;
  actualMarginPercent: number;
  rootCauses?: {
    factor?: string;
    amount?: number;
    category: string;
    description: string;
  }[];
  causes?: {
    category: 'Materials' | 'Labour' | 'Transport' | 'Suppliers' | 'Unpriced Scope' | 'Client Delay';
    expected: number;
    actual: number;
    variance: number;
    explanation: string;
  }[];
  lessonsLearned: string[];
  policyUpdatesSuggested?: string[];
  policyUpdatesApplied?: {
    field: string;
    previousValue: string | number;
    newValue: string | number;
    description: string;
  }[];
}

export interface ScenarioSimulationInput {
  title: string;
  priceAdjustmentPercent: number; // e.g. +10%
  costInflationPercent: number; // e.g. +5%
  volumeImpactEstimate?: number; // e.g. -3%
  capacityConstraintFactor?: number;
  targetServices?: string[];
}

export interface ScenarioSimulationResult {
  id: string;
  title: string;
  inputs?: ScenarioSimulationInput;
  priceAdjustmentPercent?: number;
  costInflationPercent?: number;
  projectedRevenueDeltaPercent: number; // e.g. +8.4%
  projectedConversionDeltaPercent: number; // e.g. -3.1%
  projectedContributionDeltaPercent: number; // e.g. +14.7%
  capacityUtilisationDeltaPercent: number; // e.g. +1.8%
  overallImpact: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
  summary: string;
  recommendations: string[];
  actionPlan: string[];
  applied: boolean;
  createdAt: string;
}

export interface AgentRunLog {
  id: string;
  agentName: AgentName;
  eventType: string;
  entityType: 'OPPORTUNITY' | 'JOB' | 'QUOTE' | 'EXPENSE' | 'SIMULATION' | 'PAYMENT' | 'INTEGRATION' | 'BENCHMARK';
  entityId?: string;
  inputSummary: string;
  outputSummary: string;
  decision?: DecisionType;
  confidence?: number;
  durationMs: number;
  requiresApproval: boolean;
  approved?: boolean;
  tokenUsage?: number;
  createdAt: string;
}

export interface AccountingIntegrationState {
  quickbooks: {
    connected: boolean;
    lastSync: string;
    realmId?: string;
    autoPushQuotes: boolean;
    ingestBankFeeds: boolean;
    pendingInvoicesCount: number;
  };
  xero: {
    connected: boolean;
    lastSync: string;
    tenantName?: string;
    autoReconcileBills: boolean;
    syncAccountsPayable: boolean;
  };
  stripe: {
    connected: boolean;
    lastSync: string;
    accountId?: string;
    autoGenerateDepositLinks: boolean;
    enforceLoadInPaymentGate: boolean;
    depositHoldDaysPrior: number;
  };
}

export interface WebhookEventLog {
  id: string;
  source: 'QuickBooks' | 'Xero' | 'Stripe' | 'BankFeed';
  event: string;
  payloadSummary: string;
  amount?: number;
  jobId?: string;
  status: 'PROCESSED' | 'ACTION_REQUIRED' | 'FILTERED';
  actionTaken: string;
  timestamp: string;
}

export interface OcrExtractedInvoice {
  vendorName: string;
  invoiceNumber?: string;
  invoiceDate?: string;
  totalAmount: number;
  category: 'materials' | 'labour' | 'transport' | 'suppliers' | 'other';
  description: string;
  lineItems: {
    itemDescription: string;
    quantity?: number;
    unitPrice?: number;
    total: number;
  }[];
  flaggedRisks?: string[];
  confidenceScore?: number;
}

export interface SubcontractorBenchmarkResult {
  roleOrService: string;
  region: string;
  quotedRate: number;
  regionalMedian: number;
  lowerQuartile: number;
  upperQuartile: number;
  variancePercent: number;
  assessment: 'BELOW_MEDIAN' | 'AT_MARKET' | 'PREMIUM_ABOVE_MARKET';
  summary: string;
  counterOfferRate: number;
  negotiationEmailDraft: string;
  keyNegotiationLevers: string[];
}

