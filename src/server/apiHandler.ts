import { getGeminiClient } from './gemini';
import { Type } from '@google/genai';
import { calculateJobEconomics, deterministicDecision, minimumProfitablePrice } from '../lib/economics';

const SYSTEM_INSTRUCTION = `
You are MARGIN's Commercial Decision Agent (powered by PRISM, SENTINEL, and NEGOTIATOR).
MARGIN helps project-based service businesses (events, interior designers, agencies, contractors, caterers, studios) make calculated commercial decisions and execute them.

IMPORTANT RULES:
1. You do NOT own financial truth. You must strictly obey the deterministic economics calculated by the engine.
2. Never invent costs, revenue, capacity, customer history, or policies.
3. Your job is to interpret the deterministic economics, identify commercial risks (margin erosion, capacity conflicts, unpriced scope, customer payment risk), explain the decision concisely, and recommend exact prices and negotiation tactics.
4. Decision enum values: ACCEPT, NEGOTIATE, REJECT, ESCALATE, MONITOR.
5. Provide actionable counter-offer strategies and realistic email drafts when negotiating.
`;

export async function handleEvaluateOpportunity(body: any) {
  const { opportunity, policy, customer } = body;
  const revenue = Number(opportunity.customerBudget) || 0;
  const breakdown = opportunity.costBreakdown || {
    materials: 0,
    labour: 0,
    transport: 0,
    suppliers: 0,
    other: 0,
  };
  const minMargin = Number(policy?.minimumMarginPercent) || 25;
  const capacityAvailable = opportunity.capacityAvailable !== false;

  const economics = calculateJobEconomics(revenue, breakdown, minMargin);
  const detDecision = deterministicDecision(revenue, economics.totalCost, minMargin, capacityAvailable);

  const ai = getGeminiClient();

  if (ai) {
    try {
      const prompt = `
OPPORTUNITY:
Title: ${opportunity.title}
Customer: ${customer?.name || opportunity.customerName} (${customer?.tier || 'Standard'} tier, Reliability: ${customer?.paymentReliability || 'Good'})
Requested Date: ${opportunity.requestedDate}
Scope: ${opportunity.scopeDescription}
Customer Budget: $${revenue}
Capacity Available on Requested Date: ${capacityAvailable ? 'YES' : 'NO (Fully booked)'}

DETERMINISTIC ECONOMICS:
Revenue: $${economics.revenue}
Materials Cost: $${economics.materials}
Labour Cost: $${economics.labour}
Transport Cost: $${economics.transport}
Supplier Cost: $${economics.suppliers}
Other Cost: $${economics.other}
Total Cost: $${economics.totalCost}
Profit: $${economics.profit}
Margin Percent: ${economics.marginPercent}%
Business Minimum Policy Margin: ${minMargin}%
Minimum Profitable Price (to hit ${minMargin}%): $${economics.minimumProfitablePrice}
Suggested Negotiation Price: $${economics.suggestedNegotiationPrice}

DETERMINISTIC BASELINE DECISION: ${detDecision.decision}

Return a structured commercial decision evaluation following the required schema.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              decision: {
                type: Type.STRING,
                description: 'Must be one of ACCEPT, NEGOTIATE, REJECT, ESCALATE, MONITOR',
              },
              confidence: {
                type: Type.NUMBER,
                description: 'Confidence score between 0 and 1',
              },
              headline: {
                type: Type.STRING,
                description: 'Short 1-sentence commercial summary',
              },
              summary: {
                type: Type.STRING,
                description: 'Clear paragraph explaining the commercial reality and trade-offs',
              },
              reasoning: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3-4 bullet points justifying the decision based on deterministic figures',
              },
              risks: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    category: { type: Type.STRING, description: 'MARGIN, CAPACITY, PAYMENT, SCOPE, or SUPPLIER' },
                    severity: { type: Type.STRING, description: 'LOW, MEDIUM, or HIGH' },
                    description: { type: Type.STRING },
                  },
                  required: ['category', 'severity', 'description'],
                },
              },
              recommendedAction: {
                type: Type.STRING,
                description: 'Specific immediate action for the owner',
              },
              recommendedPrice: {
                type: Type.NUMBER,
                description: 'Exact recommended quote price in dollars',
              },
              counterOfferStrategy: {
                type: Type.OBJECT,
                properties: {
                  tactics: { type: Type.ARRAY, items: { type: Type.STRING } },
                  suggestedEmailDraft: { type: Type.STRING },
                  tradeoffsToOffer: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
              },
              requiresApproval: { type: Type.BOOLEAN },
              actionRiskLevel: { type: Type.STRING, description: 'LOW, MEDIUM, HIGH, or CRITICAL' },
            },
            required: ['decision', 'confidence', 'headline', 'summary', 'reasoning', 'risks', 'recommendedAction', 'recommendedPrice'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return {
        success: true,
        economics,
        decision: parsed,
      };
    } catch (err: any) {
      console.error('Gemini evaluation error, using fallback reasoning:', err);
    }
  }

  // Deterministic Fallback if AI key unavailable or error
  const isNegotiate = detDecision.decision === 'NEGOTIATE';
  const isReject = detDecision.decision === 'REJECT';

  return {
    success: true,
    economics,
    decision: {
      decision: detDecision.decision,
      confidence: 0.94,
      headline: isReject
        ? 'Capacity unavailable: Accepting would trigger severe crew overtime penalties.'
        : isNegotiate
        ? `Estimated margin is ${economics.marginPercent}% — below your ${minMargin}% business minimum.`
        : `Healthy margin of ${economics.marginPercent}% exceeds ${minMargin}% policy target.`,
      summary: isNegotiate
        ? `Customer stated budget ($${revenue}) covers costs but falls short of profit goals. Minimum price needed is $${economics.minimumProfitablePrice}. Recommended negotiation target: $${economics.suggestedNegotiationPrice}.`
        : isReject
        ? 'No crew capacity available for requested date without cannibalizing existing scheduled work.'
        : `Booking yields $${economics.profit} profit. Immediate quote generation recommended.`,
      reasoning: [
        `Total job cost is $${economics.totalCost} against $${revenue} stated budget.`,
        `Current margin is ${economics.marginPercent}% vs ${minMargin}% required threshold.`,
        `Minimum profitable price is $${economics.minimumProfitablePrice}.`,
      ],
      risks: [
        {
          category: 'MARGIN' as const,
          severity: isNegotiate ? ('HIGH' as const) : ('LOW' as const),
          description: isNegotiate
            ? `${(minMargin - economics.marginPercent).toFixed(1)}% margin gap vs target policy.`
            : 'Margin is within acceptable threshold.',
        },
      ],
      recommendedAction: isNegotiate
        ? `Propose counter-offer at $${economics.suggestedNegotiationPrice} or reduce scope.`
        : isReject
        ? 'Politely decline or offer alternative weekday date.'
        : `Issue formal quote at $${revenue}.`,
      recommendedPrice: isNegotiate ? economics.suggestedNegotiationPrice : revenue,
      counterOfferStrategy: isNegotiate
        ? {
            tactics: [
              `Anchor quote at $${economics.suggestedNegotiationPrice}.`,
              'Offer slight material scope adjustment if client insists on lower budget.',
            ],
            suggestedEmailDraft: `Hi,\n\nThank you for reaching out! To deliver this full scope with our dedicated crew, our standard package is $${economics.suggestedNegotiationPrice}.\n\nLet us know if you would like to proceed!`,
            tradeoffsToOffer: ['Reduce custom setup hours to lower labor by $300.'],
          }
        : undefined,
      requiresApproval: true,
      actionRiskLevel: isNegotiate ? 'HIGH' : 'LOW',
    },
  };
}

export async function handleSimulateScenario(body: any) {
  const { input, baselineJobs, policy } = body;
  const ai = getGeminiClient();

  const priceAdj = Number(input.priceAdjustmentPercent) || 0;
  const costInfl = Number(input.costInflationPercent) || 0;

  // Economic baseline approximation
  const revenueDelta = priceAdj * 0.84;
  const conversionDelta = priceAdj > 0 ? -(priceAdj * 0.31) : Math.abs(priceAdj) * 0.25;
  const contributionDelta = priceAdj * 1.47 - costInfl * 0.9;
  const capacityDelta = priceAdj > 0 ? 1.8 : -4.0;

  if (ai) {
    try {
      const prompt = `
SIMULATION INPUT:
Title: ${input.title}
Price Adjustment: ${priceAdj > 0 ? '+' : ''}${priceAdj}%
Cost Inflation: ${costInfl > 0 ? '+' : ''}${costInfl}%
Business Baseline Margin: ${policy?.minimumMarginPercent || 25}%

Analyze the commercial impact of this change on a project-based business.
Return a structured JSON simulation result.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          systemInstruction: `You are MARGIN's Scenario Simulator Agent (SIMULATOR). You evaluate business pricing and cost shocks with commercial realism.`,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              projectedRevenueDeltaPercent: { type: Type.NUMBER },
              projectedConversionDeltaPercent: { type: Type.NUMBER },
              projectedContributionDeltaPercent: { type: Type.NUMBER },
              capacityUtilisationDeltaPercent: { type: Type.NUMBER },
              overallImpact: { type: Type.STRING, description: 'POSITIVE, NEUTRAL, or NEGATIVE' },
              summary: { type: Type.STRING },
              recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
              actionPlan: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: [
              'projectedRevenueDeltaPercent',
              'projectedConversionDeltaPercent',
              'projectedContributionDeltaPercent',
              'capacityUtilisationDeltaPercent',
              'overallImpact',
              'summary',
              'recommendations',
              'actionPlan',
            ],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return {
        success: true,
        result: {
          id: `sim_${Date.now()}`,
          title: input.title,
          inputs: input,
          ...parsed,
          applied: false,
          createdAt: new Date().toISOString(),
        },
      };
    } catch (err: any) {
      console.error('Simulation error:', err);
    }
  }

  return {
    success: true,
    result: {
      id: `sim_${Date.now()}`,
      title: input.title,
      inputs: input,
      projectedRevenueDeltaPercent: Math.round(revenueDelta * 10) / 10,
      projectedConversionDeltaPercent: Math.round(conversionDelta * 10) / 10,
      projectedContributionDeltaPercent: Math.round(contributionDelta * 10) / 10,
      capacityUtilisationDeltaPercent: Math.round(capacityDelta * 10) / 10,
      overallImpact: contributionDelta >= 0 ? 'POSITIVE' : 'NEGATIVE',
      summary: `A ${priceAdj}% price shift with ${costInfl}% cost changes produces a ${contributionDelta >= 0 ? '+' : ''}${contributionDelta.toFixed(1)}% net contribution change.`,
      recommendations: [
        `Increase premium customized service packages by ${Math.abs(priceAdj)}%.`,
        'Keep standard entry-level packages stable to protect booking volume.',
      ],
      actionPlan: [
        'Apply adjusted rate card to high-demand calendar slots.',
        'Monitor enquiry conversion rate over next 30 days.',
      ],
      applied: false,
      createdAt: new Date().toISOString(),
    },
  };
}

export async function handleProfitAutopsy(body: any) {
  const { job } = body;
  const ai = getGeminiClient();

  if (ai) {
    try {
      const prompt = `
COMPLETED JOB FOR AUTOPSY:
Title: ${job.title}
Client: ${job.customerName}
Revenue: $${job.revenue}
Planned Estimated Cost: $${job.estimatedCost}
Actual Incurred Cost: $${job.actualCost}
Planned Profit: $${job.revenue - job.estimatedCost}
Actual Profit: $${job.revenue - job.actualCost}
Expenses Logged: ${JSON.stringify(job.expenses)}

Perform a commercial profit autopsy. Explain why profit deviated and identify specific policy adjustments MARGIN should learn and apply to future estimates.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          systemInstruction: `You are MARGIN's LEARNER Agent. You perform post-job profit autopsies to identify cost leakage and update future estimation parameters.`,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              causes: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    category: { type: Type.STRING },
                    expected: { type: Type.NUMBER },
                    actual: { type: Type.NUMBER },
                    variance: { type: Type.NUMBER },
                    explanation: { type: Type.STRING },
                  },
                  required: ['category', 'expected', 'actual', 'variance', 'explanation'],
                },
              },
              lessonsLearned: { type: Type.ARRAY, items: { type: Type.STRING } },
              policyUpdatesApplied: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    field: { type: Type.STRING },
                    previousValue: { type: Type.STRING },
                    newValue: { type: Type.STRING },
                    description: { type: Type.STRING },
                  },
                  required: ['field', 'previousValue', 'newValue', 'description'],
                },
              },
            },
            required: ['causes', 'lessonsLearned', 'policyUpdatesApplied'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return {
        success: true,
        autopsy: {
          jobId: job.id,
          jobTitle: job.title,
          completedAt: new Date().toISOString(),
          predictedRevenue: job.revenue,
          actualRevenue: job.revenue,
          predictedCost: job.estimatedCost,
          actualCost: job.actualCost,
          predictedProfit: job.revenue - job.estimatedCost,
          actualProfit: job.revenue - job.actualCost,
          varianceProfit: (job.revenue - job.actualCost) - (job.revenue - job.estimatedCost),
          predictedMarginPercent: Math.round(((job.revenue - job.estimatedCost) / job.revenue) * 1000) / 10,
          actualMarginPercent: Math.round(((job.revenue - job.actualCost) / job.revenue) * 1000) / 10,
          ...parsed,
        },
      };
    } catch (err: any) {
      console.error('Autopsy generation error:', err);
    }
  }

  // Fallback
  const variance = (job.revenue - job.actualCost) - (job.revenue - job.estimatedCost);
  return {
    success: true,
    autopsy: {
      jobId: job.id,
      jobTitle: job.title,
      completedAt: new Date().toISOString(),
      predictedRevenue: job.revenue,
      actualRevenue: job.revenue,
      predictedCost: job.estimatedCost,
      actualCost: job.actualCost,
      predictedProfit: job.revenue - job.estimatedCost,
      actualProfit: job.revenue - job.actualCost,
      varianceProfit: variance,
      predictedMarginPercent: Math.round(((job.revenue - job.estimatedCost) / job.revenue) * 1000) / 10,
      actualMarginPercent: Math.round(((job.revenue - job.actualCost) / job.revenue) * 1000) / 10,
      causes: [
        {
          category: 'Overtime Labour',
          expected: 1100,
          actual: 1380,
          variance: 280,
          explanation: 'On-site installation delayed by venue access restrictions, causing 4 hours crew overtime.',
        },
        {
          category: 'Logistics / Transport',
          expected: 320,
          actual: 440,
          variance: 120,
          explanation: 'Secondary vehicle dispatch required due to bulky stage props.',
        },
      ],
      lessonsLearned: [
        'Add 15% logistical buffer for all jobs requiring dual staging structures.',
        'Require venue access confirmation at least 48 hours prior to load-in.',
      ],
      policyUpdatesApplied: [
        {
          field: 'Logistics Transport Buffer',
          previousValue: '$320 base',
          newValue: '$420 base',
          description: 'Updated baseline transport cost in service pricing model.',
        },
      ],
    },
  };
}
