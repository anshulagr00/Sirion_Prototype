import { Sparkles, CheckCircle2, Bold, Italic, Paperclip, Send, Save, Mail, FileText } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "motion/react";
import { useState } from "react";

interface ReviewProposalProps {
  onNavigateToStatus?: () => void;
}

export function ReviewProposal({ onNavigateToStatus }: ReviewProposalProps) {
  const [subject, setSubject] = useState("Proposed Amendment to Contract #8821 - Pricing Model Adjustment");
  const [greeting, setGreeting] = useState("Dear Acme Team,");
  const [para1, setPara1] = useState("I hope this message finds you well. I am writing to discuss an opportunity to enhance our existing partnership under Contract #8821, which has been mutually beneficial since its inception in March 2023.");
  const [para2, setPara2] = useState("To align with current market indices and ensure both parties benefit from fair, transparent pricing, we propose shifting from the current fixed-rate structure to a Dynamic Pricing Model tied to the Global Manufacturing Price Index (GMPI).");
  const [para3, setPara3] = useState("Quarterly adjustments ensure pricing reflects real-time market conditions, protecting both parties from volatility.");
  const [para4, setPara4] = useState("GMPI is a publicly available, independently verified index that eliminates pricing disputes.");
  const [para5, setPara5] = useState("Both organizations share the upside and downside of market fluctuations, strengthening our partnership.");
  const [para6, setPara6] = useState("In conjunction with the pricing model update, we would also like to discuss:");
  const [para7, setPara7] = useState("Adjusting the SLA penalty cap from 5% to 12% to better align with industry standards");
  const [para8, setPara8] = useState("Revising the annual uplift clause to CPI only (removing the +2% premium)");
  const [para9, setPara9] = useState("Introducing a volume-based discount structure for orders exceeding baseline commitments");
  const [para10, setPara10] = useState("We believe these amendments represent a win-win opportunity for both organizations. Our analysis suggests this approach could generate significant value while maintaining the strong collaborative relationship we have built.");
  const [para11, setPara11] = useState("I would welcome the opportunity to discuss this proposal in detail at your earliest convenience. Would you be available for a brief call next week? Our contract team has prepared draft amendment language and supporting market data for your review.");
  const [para12, setPara12] = useState("Thank you for your continued partnership. I look forward to your thoughts on this proposal.");
  const [closing, setClosing] = useState("Best regards,");
  const [signatureName, setSignatureName] = useState("Sarah Mitchell");
  const [signatureTitle, setSignatureTitle] = useState("VP Procurement");
  const [signatureCompany, setSignatureCompany] = useState("Your Company Name");
  const [signatureContact, setSignatureContact] = useState("contracts@yourcompany.com | (555) 123-4567");

  return (
    <motion.div 
      className="flex-1 flex flex-col overflow-hidden"
      initial={{ x: '100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* Header */}
      <div 
        className="border-b px-8 py-6"
        style={{ backgroundColor: 'white', borderColor: '#E5E7EB' }}
      >
        <div className="flex items-center gap-3 mb-2">
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: '#818BFB' }}
          >
            <Mail className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl" style={{ color: '#0B1821' }}>
              Review Outgoing Proposal - Acme Corp
            </h1>
            <p className="text-sm text-gray-600">
              Based on Strategy C: Dynamic Pricing
            </p>
          </div>
        </div>
      </div>

      {/* Split View Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - The Editor (65%) */}
        <div 
          className="flex flex-col overflow-hidden"
          style={{ flex: '0 0 65%' }}
        >
          {/* Editor Container */}
          <div className="flex-1 p-8 overflow-auto" style={{ backgroundColor: '#F5F7FA' }}>
            <div 
              className="bg-white rounded-lg flex flex-col"
              style={{ 
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                minHeight: '100%'
              }}
            >
              {/* Formatting Toolbar */}
              <div 
                className="flex items-center gap-1 px-4 py-3 border-b"
                style={{ borderColor: '#E5E7EB' }}
              >
                <button 
                  className="p-2 rounded hover:bg-gray-100 transition-colors"
                  title="Bold"
                >
                  <Bold className="w-4 h-4 text-gray-600" />
                </button>
                <button 
                  className="p-2 rounded hover:bg-gray-100 transition-colors"
                  title="Italic"
                >
                  <Italic className="w-4 h-4 text-gray-600" />
                </button>
                <div className="w-px h-6 bg-gray-300 mx-2" />
                <button 
                  className="p-2 rounded hover:bg-gray-100 transition-colors"
                  title="Attach File"
                >
                  <Paperclip className="w-4 h-4 text-gray-600" />
                </button>
                <div className="ml-auto flex items-center gap-2">
                  <div 
                    className="px-3 py-1 rounded-full text-xs flex items-center gap-1.5"
                    style={{ backgroundColor: '#F0FDF4', color: '#15803D', border: '1px solid #86EFAC' }}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Auto-saved</span>
                  </div>
                </div>
              </div>

              {/* Email Editor */}
              <div className="flex-1 p-8">
                {/* To/From Fields */}
                <div className="space-y-3 mb-6 pb-6 border-b" style={{ borderColor: '#E5E7EB' }}>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-gray-500 w-16">From:</span>
                    <span className="text-gray-900">Sarah Mitchell (VP Procurement)</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-gray-500 w-16">To:</span>
                    <span className="text-gray-900">contracts@acmecorp.com</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-gray-500 w-16">Cc:</span>
                    <span className="text-gray-400 italic">None</span>
                  </div>
                </div>

                {/* Subject Line */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm text-gray-500">Subject:</span>
                  </div>
                  <input 
                    type="text"
                    className="w-full px-3 py-2 rounded border text-sm"
                    style={{ borderColor: '#D1D5DB' }}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </div>

                {/* Email Body */}
                <div className="space-y-4 leading-relaxed text-sm">
                  <p 
                    className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => setGreeting(e.currentTarget.textContent || "")}
                  >
                    {greeting}
                  </p>

                  <p 
                    className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => setPara1(e.currentTarget.textContent || "")}
                  >
                    {para1}
                  </p>

                  <p>
                    <strong>Purpose of This Proposal</strong>
                  </p>

                  <p 
                    className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => setPara2(e.currentTarget.textContent || "")}
                  >
                    {para2}
                  </p>

                  <p>
                    <strong>Key Benefits of This Approach</strong>
                  </p>

                  <ul className="list-disc pl-5 space-y-2">
                    <li>
                      <strong>Market Alignment:</strong>{' '}
                      <span 
                        className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200 inline-block"
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) => setPara3(e.currentTarget.textContent || "")}
                      >
                        {para3}
                      </span>
                    </li>
                    <li>
                      <strong>Transparency:</strong>{' '}
                      <span 
                        className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200 inline-block"
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) => setPara4(e.currentTarget.textContent || "")}
                      >
                        {para4}
                      </span>
                    </li>
                    <li>
                      <strong>Risk Sharing:</strong>{' '}
                      <span 
                        className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200 inline-block"
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) => setPara5(e.currentTarget.textContent || "")}
                      >
                        {para5}
                      </span>
                    </li>
                  </ul>

                  <p>
                    <strong>Additional Proposed Enhancements</strong>
                  </p>

                  <p 
                    className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => setPara6(e.currentTarget.textContent || "")}
                  >
                    {para6}
                  </p>

                  <ul className="list-disc pl-5 space-y-2">
                    <li 
                      className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => setPara7(e.currentTarget.textContent || "")}
                    >
                      {para7}
                    </li>
                    <li 
                      className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => setPara8(e.currentTarget.textContent || "")}
                    >
                      {para8}
                    </li>
                    <li 
                      className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => setPara9(e.currentTarget.textContent || "")}
                    >
                      {para9}
                    </li>
                  </ul>

                  <p>
                    <strong>Next Steps</strong>
                  </p>

                  <p 
                    className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => setPara10(e.currentTarget.textContent || "")}
                  >
                    {para10}
                  </p>

                  <p 
                    className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => setPara11(e.currentTarget.textContent || "")}
                  >
                    {para11}
                  </p>

                  <p 
                    className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => setPara12(e.currentTarget.textContent || "")}
                  >
                    {para12}
                  </p>

                  <p 
                    className="mt-6 px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => setClosing(e.currentTarget.textContent || "")}
                  >
                    {closing}
                  </p>

                  <div className="mt-4">
                    <div>
                      <strong 
                        className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200 inline-block"
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) => setSignatureName(e.currentTarget.textContent || "")}
                      >
                        {signatureName}
                      </strong>
                    </div>
                    <div 
                      className="text-gray-600 px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200 inline-block"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => setSignatureTitle(e.currentTarget.textContent || "")}
                    >
                      {signatureTitle}
                    </div>
                    <div 
                      className="text-gray-600 px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200 inline-block"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => setSignatureCompany(e.currentTarget.textContent || "")}
                    >
                      {signatureCompany}
                    </div>
                    <div 
                      className="text-gray-500 text-xs mt-2 px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200 inline-block"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => setSignatureContact(e.currentTarget.textContent || "")}
                    >
                      {signatureContact}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - AI Coach (35%) */}
        <div 
          className="border-l overflow-auto"
          style={{ 
            flex: '0 0 35%',
            backgroundColor: '#F5F6F6',
            borderColor: '#E5E7EB'
          }}
        >
          <div className="p-6 space-y-6">
            {/* Panel Header */}
            <div className="flex items-center gap-2 mb-6">
              <div 
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: '#818BFB' }}
              >
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <h2 className="text-lg" style={{ color: '#0B1821' }}>
                Sirion Copilot
              </h2>
            </div>

            {/* Strategy Check Card */}
            <div 
              className="bg-white rounded-lg p-4 border-l-4"
              style={{ 
                borderColor: '#818BFB',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
              }}
            >
              <div className="flex items-start gap-3 mb-3">
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: '#F8F9FF' }}
                >
                  <CheckCircle2 className="w-4 h-4" style={{ color: '#818BFB' }} />
                </div>
                <div>
                  <div className="text-sm mb-1" style={{ color: '#818BFB' }}>
                    <strong>Strategy Check</strong>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-700 mb-3">
                This text aligns <strong>98%</strong> with the 'Dynamic Pricing' strategy you selected.
              </p>
              <div className="h-2 rounded-full" style={{ backgroundColor: '#E5E7EB' }}>
                <div 
                  className="h-2 rounded-full" 
                  style={{ backgroundColor: '#818BFB', width: '98%' }}
                />
              </div>
              <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                <span>Alignment Score</span>
                <span><strong>98/100</strong></span>
              </div>
            </div>

            {/* Tone Analysis Card */}
            <div 
              className="bg-white rounded-lg p-4 border-l-4"
              style={{ 
                borderColor: '#10B981',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
              }}
            >
              <div className="flex items-start gap-3 mb-3">
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: '#D1FAE5' }}
                >
                  <CheckCircle2 className="w-4 h-4" style={{ color: '#10B981' }} />
                </div>
                <div>
                  <div className="text-sm mb-1" style={{ color: '#065F46' }}>
                    <strong>Tone Analysis</strong>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-700 mb-3">
                <strong>Cooperative but Firm</strong>
              </p>
              <p className="text-xs text-gray-500">
                ✓ Balances assertiveness with partnership language<br/>
                ✓ Emphasizes mutual benefits<br/>
                ✓ Professional and respectful
              </p>
            </div>

            {/* Communication Insights */}
            <div 
              className="bg-white rounded-lg p-4"
              style={{ boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}
            >
              <div className="text-sm mb-3" style={{ color: '#0B1821' }}>
                <strong>Communication Insights</strong>
              </div>
              <div className="space-y-3 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Readability Score:</span>
                  <span className="text-gray-900">Professional (Grade 12)</span>
                </div>
                <div className="flex justify-between">
                  <span>Word Count:</span>
                  <span className="text-gray-900">387</span>
                </div>
                <div className="flex justify-between">
                  <span>Sentiment:</span>
                  <span style={{ color: '#10B981' }}>Positive</span>
                </div>
                <div className="flex justify-between">
                  <span>Key Terms Mentioned:</span>
                  <span className="text-gray-900">7</span>
                </div>
              </div>
            </div>

            {/* AI Recommendations */}
            <div 
              className="rounded-lg p-4"
              style={{ 
                backgroundColor: '#F8F9FF',
                border: '1px solid #818BFB'
              }}
            >
              <div className="flex items-start gap-2 mb-2">
                <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#818BFB' }} />
                <div className="text-xs" style={{ color: '#818BFB' }}>
                  <strong>AI Recommendation</strong>
                </div>
              </div>
              <p className="text-xs text-gray-700 mb-3">
                Consider attaching the market analysis report and draft amendment language mentioned 
                in the email to strengthen credibility.
              </p>
              <button 
                className="text-xs hover:underline flex items-center gap-1"
                style={{ color: '#818BFB' }}
              >
                <Paperclip className="w-3 h-3" />
                Attach Documents (2 files ready)
              </button>
            </div>

            {/* Historical Context */}
            <div 
              className="bg-white rounded-lg p-4"
              style={{ boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}
            >
              <div className="text-sm mb-3" style={{ color: '#0B1821' }}>
                <strong>Previous Interactions</strong>
              </div>
              <div className="space-y-3">
                <div className="text-xs">
                  <div className="text-gray-500 mb-1">Last Contact:</div>
                  <div className="text-gray-900">Oct 15, 2025 - Quarterly Business Review</div>
                </div>
                <div className="text-xs">
                  <div className="text-gray-500 mb-1">Relationship Quality:</div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 rounded-full" style={{ backgroundColor: '#E5E7EB' }}>
                      <div 
                        className="h-2 rounded-full" 
                        style={{ backgroundColor: '#10B981', width: '85%' }}
                      />
                    </div>
                    <span className="text-gray-900">Strong</span>
                  </div>
                </div>
                <div className="text-xs">
                  <div className="text-gray-500 mb-1">Response Time (Avg):</div>
                  <div className="text-gray-900">1.5 business days</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Action Bar */}
      <div 
        className="border-t px-8 py-4 flex items-center justify-between"
        style={{ backgroundColor: 'white', borderColor: '#E5E7EB' }}
      >
        <div className="text-xs text-gray-500 flex items-center gap-2">
          <FileText className="w-4 h-4" />
          <span>Draft saved automatically</span>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="px-6"
            style={{ borderColor: '#D1D5DB', color: '#6B7280' }}
          >
            <Save className="w-4 h-4 mr-2" />
            Save as Draft
          </Button>
          <Button
            onClick={onNavigateToStatus}
            className="px-6"
            style={{ 
              backgroundColor: '#818BFB',
              color: 'white'
            }}
          >
            <Send className="w-4 h-4 mr-2" />
            Approve & Send
          </Button>
        </div>
      </div>
    </motion.div>
  );
}