import { AlertCircle, TrendingUp, CheckCircle2, Sparkles, ArrowRight, Target } from "lucide-react";
import { Button } from "./ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

interface RenegotiationBuilderProps {
  onNavigateToReview?: () => void;
}

export function RenegotiationBuilder({ onNavigateToReview }: RenegotiationBuilderProps) {
  // Data for waterfall chart
  const waterfallData = [
    { name: 'Current Cost', value: 8500, fill: '#EF4444' },
    { name: 'Dynamic Pricing', value: -2000, fill: '#10B981' },
    { name: 'SLA Adjustment', value: -1500, fill: '#10B981' },
    { name: 'Uplift Reform', value: -500, fill: '#10B981' },
    { name: 'New Total', value: 4500, fill: '#0D5E68' },
  ];

  // Calculate acceptance percentage for the radial gauge
  const acceptancePercentage = 78;
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (acceptancePercentage / 100) * circumference;

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Header */}
      <div 
        className="border-b px-8 py-6"
        style={{ backgroundColor: 'white', borderColor: '#E5E7EB' }}
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: '#818BFB' }}
              >
                <Target className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl" style={{ color: '#0B1821' }}>
                Strategy C: Optimized Renegotiation
              </h1>
              <div 
                className="px-3 py-1 rounded-full text-xs flex items-center gap-1.5"
                style={{ backgroundColor: '#F0FDF4', color: '#15803D', border: '1px solid #86EFAC' }}
              >
                <Sparkles className="w-3 h-3" />
                AI Recommended
              </div>
            </div>
            <p className="text-gray-600">
              Contract #8821 - Acme Corp | Intelligent renegotiation framework based on market intelligence
            </p>
          </div>
        </div>
      </div>

      {/* Three Column Layout */}
      <div className="flex-1 overflow-auto p-8" style={{ backgroundColor: '#F5F7FA' }}>
        <div className="max-w-[1440px] mx-auto grid grid-cols-3 gap-6">
          
          {/* Column 1: Current Bottlenecks */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="w-5 h-5" style={{ color: '#EF4444' }} />
              <h2 className="text-lg" style={{ color: '#0B1821' }}>
                Current Bottlenecks
              </h2>
            </div>

            {/* Bottleneck 1 */}
            <div 
              className="bg-white rounded-lg p-5 border-l-4"
              style={{ 
                borderColor: '#EF4444',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
              }}
            >
              <div className="flex items-start gap-3">
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-1"
                  style={{ backgroundColor: '#FEE2E2' }}
                >
                  <div className="text-sm" style={{ color: '#EF4444' }}>1</div>
                </div>
                <div className="flex-1">
                  <div className="mb-1" style={{ color: '#0B1821' }}>
                    <strong>Pricing Model: Fixed Rate</strong>
                  </div>
                  <p className="text-sm text-gray-600">
                    Market pricing has decreased by 15% since contract inception
                  </p>
                  <div className="mt-3 pt-3 border-t" style={{ borderColor: '#F3F4F6' }}>
                    <div className="text-xs text-gray-500">Annual Value Leakage</div>
                    <div className="text-lg" style={{ color: '#EF4444' }}>
                      <strong>$2.0M</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottleneck 2 */}
            <div 
              className="bg-white rounded-lg p-5 border-l-4"
              style={{ 
                borderColor: '#EF4444',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
              }}
            >
              <div className="flex items-start gap-3">
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-1"
                  style={{ backgroundColor: '#FEE2E2' }}
                >
                  <div className="text-sm" style={{ color: '#EF4444' }}>2</div>
                </div>
                <div className="flex-1">
                  <div className="mb-1" style={{ color: '#0B1821' }}>
                    <strong>SLA Penalties: Capped at 5%</strong>
                  </div>
                  <p className="text-sm text-gray-600">
                    Industry average penalty caps at 15% provide better protection
                  </p>
                  <div className="mt-3 pt-3 border-t" style={{ borderColor: '#F3F4F6' }}>
                    <div className="text-xs text-gray-500">Risk Exposure Gap</div>
                    <div className="text-lg" style={{ color: '#EF4444' }}>
                      <strong>$1.5M</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottleneck 3 */}
            <div 
              className="bg-white rounded-lg p-5 border-l-4"
              style={{ 
                borderColor: '#EF4444',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
              }}
            >
              <div className="flex items-start gap-3">
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-1"
                  style={{ backgroundColor: '#FEE2E2' }}
                >
                  <div className="text-sm" style={{ color: '#EF4444' }}>3</div>
                </div>
                <div className="flex-1">
                  <div className="mb-1" style={{ color: '#0B1821' }}>
                    <strong>Annual Uplift: CPI + 2%</strong>
                  </div>
                  <p className="text-sm text-gray-600">
                    Automatic escalator exceeds actual cost increases in this category
                  </p>
                  <div className="mt-3 pt-3 border-t" style={{ borderColor: '#F3F4F6' }}>
                    <div className="text-xs text-gray-500">Compounding Overpayment</div>
                    <div className="text-lg" style={{ color: '#EF4444' }}>
                      <strong>$0.5M</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Total Leakage Summary */}
            <div 
              className="rounded-lg p-5"
              style={{ 
                backgroundColor: '#FEE2E2',
                border: '2px solid #EF4444'
              }}
            >
              <div className="text-sm text-gray-700 mb-1">Total Annual Value Leakage</div>
              <div className="text-3xl" style={{ color: '#EF4444' }}>
                <strong>$4.0M</strong>
              </div>
            </div>
          </div>

          {/* Column 2: AI Proposed Terms */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5" style={{ color: '#818BFB' }} />
              <h2 className="text-lg" style={{ color: '#0B1821' }}>
                AI Proposed Terms
              </h2>
            </div>

            {/* Main Proposal Card */}
            <div 
              className="bg-white rounded-lg p-6 border-2"
              style={{ 
                borderColor: '#818BFB',
                boxShadow: '0 4px 6px -1px rgba(129, 139, 251, 0.1)'
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-xs mb-2" style={{ color: '#818BFB' }}>
                    <strong>RECOMMENDED AMENDMENT</strong>
                  </div>
                  <h3 className="text-lg mb-2" style={{ color: '#0B1821' }}>
                    Fallback Clause 4.1
                  </h3>
                </div>
                <div 
                  className="px-3 py-1 rounded-full text-xs"
                  style={{ backgroundColor: '#F0FDF4', color: '#15803D', border: '1px solid #86EFAC' }}
                >
                  Win-Win Opportunity
                </div>
              </div>

              <div 
                className="rounded-lg p-4 mb-4"
                style={{ backgroundColor: '#F8F9FF' }}
              >
                <p className="text-sm mb-3" style={{ color: '#0B1821' }}>
                  <strong>Switch to Dynamic Pricing tied to Index X</strong>
                </p>
                <p className="text-xs text-gray-600 mb-3">
                  Replace fixed-rate structure with quarterly adjustments based on the Global Manufacturing 
                  Price Index (GMPI), ensuring market-aligned pricing that protects both parties from volatility.
                </p>
                <div className="flex items-center gap-2 text-xs" style={{ color: '#818BFB' }}>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Reduces buyer overpayment risk by 85%</span>
                </div>
              </div>

              {/* Additional Terms */}
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-4 h-4 flex-shrink-0 mt-1" style={{ color: '#818BFB' }} />
                  <div className="text-sm">
                    <strong>SLA Enhancement:</strong>
                    <span className="text-gray-600"> Increase penalty cap to 12% (negotiable to 15%)</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-4 h-4 flex-shrink-0 mt-1" style={{ color: '#818BFB' }} />
                  <div className="text-sm">
                    <strong>Uplift Reform:</strong>
                    <span className="text-gray-600"> Change to CPI only, remove +2% premium</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-4 h-4 flex-shrink-0 mt-1" style={{ color: '#818BFB' }} />
                  <div className="text-sm">
                    <strong>Volume Discount:</strong>
                    <span className="text-gray-600"> New tiered structure for orders exceeding baseline</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Acceptance Gauge */}
            <div 
              className="bg-white rounded-lg p-6"
              style={{ boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}
            >
              <div className="text-sm mb-4" style={{ color: '#0B1821' }}>
                <strong>Supplier Acceptance Likelihood</strong>
              </div>

              {/* Radial Gauge */}
              <div className="flex items-center justify-center mb-4">
                <div className="relative" style={{ width: '180px', height: '180px' }}>
                  <svg width="180" height="180" viewBox="0 0 180 180">
                    {/* Background circle */}
                    <circle
                      cx="90"
                      cy="90"
                      r={radius}
                      fill="none"
                      stroke="#E5E7EB"
                      strokeWidth="12"
                    />
                    {/* Progress circle */}
                    <circle
                      cx="90"
                      cy="90"
                      r={radius}
                      fill="none"
                      stroke="#818BFB"
                      strokeWidth="12"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                      transform="rotate(-90 90 90)"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <div className="text-4xl" style={{ color: '#818BFB' }}>
                      <strong>{acceptancePercentage}%</strong>
                    </div>
                    <div className="text-xs text-gray-500">Likelihood</div>
                  </div>
                </div>
              </div>

              <div 
                className="rounded-lg p-3 text-xs"
                style={{ backgroundColor: '#F8F9FF', color: '#6B7280' }}
              >
                <div className="flex items-start gap-2">
                  <Sparkles className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: '#818BFB' }} />
                  <span>
                    Based on Acme Corp's recent renewal history, supplier financial health, 
                    and competitive market analysis
                  </span>
                </div>
              </div>
            </div>

            {/* Supporting Evidence */}
            <div 
              className="rounded-lg p-4"
              style={{ backgroundColor: '#F8F9FF', border: '1px solid #818BFB' }}
            >
              <div className="text-xs mb-2" style={{ color: '#818BFB' }}>
                <strong>NEGOTIATION LEVERAGE</strong>
              </div>
              <div className="space-y-2 text-xs text-gray-700">
                <div className="flex justify-between">
                  <span>• Alternative Suppliers Available:</span>
                  <span><strong>4</strong></span>
                </div>
                <div className="flex justify-between">
                  <span>• Avg. Switching Cost:</span>
                  <span><strong>$380K</strong></span>
                </div>
                <div className="flex justify-between">
                  <span>• Acme's Revenue from This Contract:</span>
                  <span><strong>8.2%</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Projected Impact */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5" style={{ color: '#0D5E68' }} />
              <h2 className="text-lg" style={{ color: '#0B1821' }}>
                Projected Impact
              </h2>
            </div>

            {/* Big Savings Metric */}
            <div 
              className="bg-white rounded-lg p-8 text-center border-2"
              style={{ 
                borderColor: '#0D5E68',
                boxShadow: '0 4px 6px -1px rgba(13, 94, 104, 0.1)'
              }}
            >
              <div className="text-sm text-gray-600 mb-2">Projected Annual Net Savings</div>
              <div className="text-5xl mb-2" style={{ color: '#0D5E68' }}>
                <strong>+$4.0M</strong>
              </div>
              <div 
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs"
                style={{ backgroundColor: '#D1FAE5', color: '#065F46' }}
              >
                <TrendingUp className="w-3 h-3" />
                <span>47% improvement vs. current state</span>
              </div>
            </div>

            {/* Waterfall Chart */}
            <div 
              className="bg-white rounded-lg p-6"
              style={{ boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}
            >
              <div className="text-sm mb-4" style={{ color: '#0B1821' }}>
                <strong>Before vs After Analysis</strong>
              </div>
              
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={waterfallData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fontSize: 11, fill: '#6B7280' }}
                    angle={-20}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis 
                    tick={{ fontSize: 11, fill: '#6B7280' }}
                    label={{ value: 'Cost ($K)', angle: -90, position: 'insideLeft', style: { fontSize: 11, fill: '#6B7280' } }}
                  />
                  <Tooltip 
                    formatter={(value: number) => `$${Math.abs(value)}K`}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB' }}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {waterfallData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>

              <div className="mt-4 pt-4 border-t" style={{ borderColor: '#F3F4F6' }}>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <div className="text-gray-500 mb-1">Current Annual Cost</div>
                    <div className="text-lg" style={{ color: '#EF4444' }}>
                      <strong>$8.5M</strong>
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-500 mb-1">Optimized Cost</div>
                    <div className="text-lg" style={{ color: '#0D5E68' }}>
                      <strong>$4.5M</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Metrics */}
            <div 
              className="bg-white rounded-lg p-5"
              style={{ boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}
            >
              <div className="text-sm mb-4" style={{ color: '#0B1821' }}>
                <strong>Additional Benefits</strong>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-xs text-gray-600">Risk Reduction Score</div>
                  <div className="text-sm" style={{ color: '#10B981' }}>
                    <strong>+42%</strong>
                  </div>
                </div>
                <div className="h-2 rounded-full" style={{ backgroundColor: '#E5E7EB' }}>
                  <div 
                    className="h-2 rounded-full" 
                    style={{ backgroundColor: '#10B981', width: '42%' }}
                  />
                </div>
                
                <div className="flex items-center justify-between mt-4">
                  <div className="text-xs text-gray-600">Contract Flexibility</div>
                  <div className="text-sm" style={{ color: '#10B981' }}>
                    <strong>+65%</strong>
                  </div>
                </div>
                <div className="h-2 rounded-full" style={{ backgroundColor: '#E5E7EB' }}>
                  <div 
                    className="h-2 rounded-full" 
                    style={{ backgroundColor: '#10B981', width: '65%' }}
                  />
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div className="text-xs text-gray-600">Expected Timeline</div>
                  <div className="text-sm" style={{ color: '#0D5E68' }}>
                    <strong>45-60 days</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Primary Action Button */}
            <Button
              className="w-full py-6 text-base"
              style={{ 
                backgroundColor: '#818BFB',
                color: 'white'
              }}
              onClick={onNavigateToReview}
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Initiate Negotiation Sequence
            </Button>

            {/* Secondary Info */}
            <div 
              className="rounded-lg p-4 text-xs text-center"
              style={{ backgroundColor: '#F8F9FF', color: '#6B7280' }}
            >
              Next: AI will generate talking points, draft amendment language, and schedule stakeholder briefing
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}