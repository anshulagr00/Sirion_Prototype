import { AlertTriangle, TrendingDown, XCircle, TrendingUp, Sparkles, FileText, Database, Globe } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { useState } from "react";
import { TerminationModal } from "./TerminationModal";
import { Button } from "./ui/button";

interface ScenarioComparisonProps {
  onNavigateToEditor?: () => void;
  onNavigateToRenegotiation?: () => void;
}

export function ScenarioComparison({ onNavigateToEditor, onNavigateToRenegotiation }: ScenarioComparisonProps) {
  const [isTerminationModalOpen, setIsTerminationModalOpen] = useState(false);
  
  const chartData = [
    { name: "Continue Contract", value: -2.4, color: "#EF4444" },
    { name: "Total Exit Cost", value: -1.8, color: "#F59E0B" },
    { name: "Renegotiate Terms", value: 4.0, color: "#818BFB" }
  ];

  return (
    <div className="space-y-6">
      {/* Warning Banner */}
      <div
        className="flex items-center gap-4 p-4 rounded-lg border"
        style={{ backgroundColor: '#FEF2F2', borderColor: '#FEE2E2' }}
      >
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: '#EF4444' }}
        >
          <AlertTriangle className="w-6 h-6 text-white" />
        </div>
        <div>
          <div className="text-red-900">
            Status: High-Risk Termination Candidate
          </div>
          <div className="text-red-700">
            Sustained value leakage detected ($1.2M annualized)
          </div>
        </div>
      </div>

      {/* Scenario Cards */}
      <div className="grid grid-cols-3 gap-6" id="scenario-cards">
        {/* Card 1: Status Quo */}
        <div className="bg-white rounded-lg border p-6 flex flex-col" style={{ borderColor: '#E5E7EB' }}>
          <div className="flex items-start justify-between mb-4">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#FEE2E2' }}
            >
              <TrendingDown className="w-5 h-5" style={{ color: '#EF4444' }} />
            </div>
            <span
              className="px-3 py-1 rounded-full text-xs"
              style={{ backgroundColor: '#FEE2E2', color: '#991B1B' }}
            >
              High Risk
            </span>
          </div>
          <h3 className="mb-2" style={{ color: '#0D5E68' }}>
            Continue Contract
          </h3>
          <div className="text-gray-600 text-sm mb-4">Maintain current terms without intervention</div>
          <div className="mt-auto">
            <div className="text-xs text-gray-500 mb-1">Projected Leakage (18mo)</div>
            <div className="text-3xl" style={{ color: '#EF4444' }}>
              -$2.4M
            </div>
          </div>
        </div>

        {/* Card 2: Termination */}
        <div className="bg-white rounded-lg border p-6 flex flex-col" style={{ borderColor: '#E5E7EB' }}>
          <div className="flex items-start justify-between mb-4">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#FEF3C7' }}
            >
              <XCircle className="w-5 h-5" style={{ color: '#F59E0B' }} />
            </div>
            <span
              className="px-3 py-1 rounded-full text-xs"
              style={{ backgroundColor: '#FEF3C7', color: '#92400E' }}
            >
              Medium Risk
            </span>
          </div>
          <h3 className="mb-2" style={{ color: '#0D5E68' }}>
            Total Cost of Exit (TCE)
          </h3>
          <div className="text-gray-600 text-sm mb-4">Includes penalties + wind-down costs</div>
          <div className="mt-auto space-y-4">
            <div>
              <div className="text-xs text-gray-500 mb-1">Net Cost (18mo)</div>
              <div className="text-3xl" style={{ color: '#F59E0B' }}>
                -$1.8M
              </div>
            </div>
            <Button
              onClick={() => setIsTerminationModalOpen(true)}
              variant="outline"
              className="w-full"
              style={{ borderColor: '#F59E0B', color: '#F59E0B' }}
            >
              <FileText className="w-4 h-4 mr-2" />
              Execute Termination
            </Button>
          </div>
        </div>

        {/* Card 3: Renegotiation (Recommended) */}
        <div
          className="rounded-lg border-2 p-6 flex flex-col relative overflow-hidden"
          style={{ borderColor: '#818BFB', backgroundColor: '#F8F9FF' }}
        >
          <div
            className="absolute top-0 right-0 px-4 py-1 text-xs text-white flex items-center gap-1"
            style={{ backgroundColor: '#818BFB' }}
          >
            <Sparkles className="w-3 h-3" />
            AI Recommended Strategy
          </div>
          <div className="flex items-start justify-between mb-4 mt-6">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#818BFB' }}
            >
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div
              className="px-3 py-1 rounded-full text-xs flex items-center gap-2"
              style={{ backgroundColor: '#818BFB', color: 'white' }}
            >
              <div className="w-2 h-2 rounded-full bg-white"></div>
              85% Confidence
            </div>
          </div>
          <h3 className="mb-2" style={{ color: '#0D5E68' }}>
            Renegotiate Terms
          </h3>
          <div className="text-gray-600 text-sm mb-4">Optimize pricing model and SLA requirements</div>
          <div className="mt-auto">
            <div className="text-xs text-gray-500 mb-1">Projected Upside (18mo)</div>
            <div className="text-3xl mb-4" style={{ color: '#10B981' }}>
              +$4.0M
            </div>
            <Button
              onClick={onNavigateToRenegotiation}
              className="w-full"
              style={{ backgroundColor: '#818BFB', color: 'white' }}
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Negotiate Better Terms
            </Button>
          </div>
        </div>
      </div>

      {/* AI Data Synthesis Section */}
      <div className="bg-white rounded-lg border p-6 relative" style={{ borderColor: '#E5E7EB' }}>
        <div className="mb-6">
          <h3 className="mb-1" style={{ color: '#0D5E68' }}>
            AI Data Synthesis & Logic
          </h3>
          <div className="text-sm text-gray-600">
            Multi-source intelligence feeding TCE calculation model
          </div>
        </div>

        {/* Visual Connector Line */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full h-6">
          <div className="w-0.5 h-full mx-auto" style={{ backgroundColor: '#818BFB' }}></div>
          <div 
            className="absolute bottom-0 left-1/2 transform -translate-x-1/2"
            style={{
              width: 0,
              height: 0,
              borderLeft: '6px solid transparent',
              borderRight: '6px solid transparent',
              borderBottom: '8px solid #818BFB'
            }}
          ></div>
        </div>

        {/* Data Connector Blocks */}
        <div className="grid grid-cols-3 gap-6 relative">
          {/* Connector lines going up */}
          <div className="absolute -top-6 left-0 w-full h-6 pointer-events-none">
            <svg width="100%" height="100%" className="absolute inset-0">
              {/* Left block to center */}
              <path
                d="M 16.666% 100% L 16.666% 50% L 50% 50% L 50% 0%"
                stroke="#818BFB"
                strokeWidth="2"
                fill="none"
                strokeDasharray="4 4"
                opacity="0.5"
              />
              {/* Center block to center */}
              <path
                d="M 50% 100% L 50% 0%"
                stroke="#818BFB"
                strokeWidth="2"
                fill="none"
                strokeDasharray="4 4"
                opacity="0.5"
              />
              {/* Right block to center */}
              <path
                d="M 83.333% 100% L 83.333% 50% L 50% 50% L 50% 0%"
                stroke="#818BFB"
                strokeWidth="2"
                fill="none"
                strokeDasharray="4 4"
                opacity="0.5"
              />
            </svg>
          </div>

          {/* Block 1: Legal Analysis */}
          <div 
            className="border rounded-lg p-4"
            style={{ borderColor: '#818BFB', backgroundColor: '#F8F9FF' }}
          >
            <div className="flex items-start gap-3 mb-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: '#818BFB' }}
              >
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm mb-1" style={{ color: '#0D5E68' }}>
                  Legal Analysis
                </div>
                <div className="text-xs text-gray-500">Contract AI Parser</div>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full mt-1.5" style={{ backgroundColor: '#818BFB' }}></div>
                <div>Contract Clauses extracted</div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full mt-1.5" style={{ backgroundColor: '#818BFB' }}></div>
                <div>Penalty for Convenience: <span className="text-red-600">Yes</span></div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full mt-1.5" style={{ backgroundColor: '#818BFB' }}></div>
                <div>Notice Period: <span style={{ color: '#0D5E68' }}>60 Days</span></div>
              </div>
            </div>
          </div>

          {/* Block 2: Financial Integration */}
          <div 
            className="border rounded-lg p-4"
            style={{ borderColor: '#818BFB', backgroundColor: '#F8F9FF' }}
          >
            <div className="flex items-start gap-3 mb-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: '#818BFB' }}
              >
                <Database className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm mb-1" style={{ color: '#0D5E68' }}>
                  Financial Integration
                </div>
                <div className="text-xs text-gray-500">ERP Database</div>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full mt-1.5" style={{ backgroundColor: '#818BFB' }}></div>
                <div>ERP Data Synced</div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full mt-1.5" style={{ backgroundColor: '#818BFB' }}></div>
                <div>Inventory Write-off Estimate: <span style={{ color: '#F59E0B' }}>$450k</span></div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full mt-1.5" style={{ backgroundColor: '#818BFB' }}></div>
                <div>Transition costs calculated</div>
              </div>
            </div>
          </div>

          {/* Block 3: Market Simulation */}
          <div 
            className="border rounded-lg p-4"
            style={{ borderColor: '#818BFB', backgroundColor: '#F8F9FF' }}
          >
            <div className="flex items-start gap-3 mb-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: '#818BFB' }}
              >
                <Globe className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm mb-1" style={{ color: '#0D5E68' }}>
                  Market Simulation
                </div>
                <div className="text-xs text-gray-500">Supply Chain Intelligence</div>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full mt-1.5" style={{ backgroundColor: '#818BFB' }}></div>
                <div>Supply Chain Intelligence</div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full mt-1.5" style={{ backgroundColor: '#818BFB' }}></div>
                <div>Replacement Vendor Time-to-Source: <span style={{ color: '#0D5E68' }}>4.5 Months</span></div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full mt-1.5" style={{ backgroundColor: '#818BFB' }}></div>
                <div>Market availability: High</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bar Chart Section */}
      <div className="bg-white rounded-lg border p-6" style={{ borderColor: '#E5E7EB' }}>
        <div className="mb-6">
          <h3 className="mb-1" style={{ color: '#0D5E68' }}>
            Financial Impact over 18 Months
          </h3>
          <div className="text-sm text-gray-600">
            Comparative analysis of strategic pathways
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis 
              dataKey="name" 
              tick={{ fill: '#6B7280', fontSize: 12 }}
              axisLine={{ stroke: '#E5E7EB' }}
            />
            <YAxis 
              tick={{ fill: '#6B7280', fontSize: 12 }}
              axisLine={{ stroke: '#E5E7EB' }}
              label={{ value: 'Financial Impact ($M)', angle: -90, position: 'insideLeft', style: { fill: '#6B7280' } }}
            />
            <Tooltip 
              formatter={(value: number) => [`$${value}M`, 'Financial Impact']}
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                padding: '8px 12px'
              }}
            />
            <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={80}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Termination Modal */}
      <TerminationModal 
        open={isTerminationModalOpen} 
        onOpenChange={setIsTerminationModalOpen}
        onNavigateToEditor={onNavigateToEditor}
      />
    </div>
  );
}