import { AlertTriangle, CheckCircle, Sparkles, FileText } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

export function DocumentEditor() {
  const [date, setDate] = useState("November 20, 2025");
  const [recipientName, setRecipientName] = useState("Acme Corporation");
  const [recipientDept, setRecipientDept] = useState("Attn: Contract Management Department");
  const [recipientAddress1, setRecipientAddress1] = useState("1234 Industrial Parkway");
  const [recipientAddress2, setRecipientAddress2] = useState("Chicago, IL 60601");
  const [subject, setSubject] = useState("RE: Notice of Termination for Convenience - Contract #8821");
  const [salutation, setSalutation] = useState("Dear Contract Administrator,");
  const [penaltyAmount, setPenaltyAmount] = useState("$1,500,000");
  const [signatureName, setSignatureName] = useState("Sarah Mitchell");
  const [signatureTitle, setSignatureTitle] = useState("VP Procurement");
  const [signatureCompany, setSignatureCompany] = useState("Your Company Name");

  const [para1, setPara1] = useState("Pursuant to Clause 14.2 (Termination for Convenience) of Contract #8821 dated March 15, 2023, this letter serves as formal notice of our intention to terminate the above-referenced agreement.");
  const [para2, setPara2] = useState("In accordance with the contractual terms, we hereby provide 60 days notice, with the effective termination date being January 19, 2026.");
  const [para3, setPara3] = useState("As stipulated in Section 14.2.b of the agreement, the early termination of this contract triggers certain financial obligations. Our finance team has calculated the total cost associated with this termination action.");
  const [para4, setPara4] = useState("This amount represents the sum of the early termination fee ($850,000), inventory write-off costs ($450,000), and transition expenses ($200,000) as outlined in the contract schedules and confirmed through our ERP system analysis.");
  const [para5, setPara5] = useState("Payment of the above penalty amount shall be made within thirty (30) days of the termination effective date, in accordance with the payment terms specified in Section 14.2.c.");
  const [para6, setPara6] = useState("We request that you acknowledge receipt of this notice within five (5) business days and coordinate with our procurement team to establish a comprehensive transition plan. Our team is committed to ensuring a smooth wind-down of all services and obligations under this agreement.");
  const [para7, setPara7] = useState("Should you have any questions regarding this notice or the termination process, please contact our Contract Management Office at contracts@yourcompany.com or (555) 123-4567.");
  const [para8, setPara8] = useState("We appreciate your cooperation during this transition period and look forward to an orderly conclusion of our contractual relationship.");

  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleFinalize = () => {
    setShowSuccessModal(true);
  };

  return (
    <div className="flex h-screen" style={{ backgroundColor: '#F5F6F6' }}>
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div 
          className="border-b px-8 py-4 flex items-center justify-between"
          style={{ backgroundColor: 'white', borderColor: '#E5E7EB' }}
        >
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5" style={{ color: '#0D5E68' }} />
              <h1 className="text-xl" style={{ color: '#0B1821' }}>
                Drafting: Notice of Termination - Acme Corp
              </h1>
            </div>
            <div 
              className="px-3 py-1 rounded-full text-xs flex items-center gap-1.5"
              style={{ backgroundColor: '#F8F9FF', color: '#818BFB', border: '1px solid #818BFB' }}
            >
              <Sparkles className="w-3 h-3" />
              AI Draft v1
            </div>
          </div>
        </div>

        {/* Editor Layout */}
        <div className="flex-1 flex overflow-hidden">
          {/* Document Canvas - Left 70% */}
          <div className="flex-1 p-8 overflow-auto" style={{ flex: '0 0 70%' }}>
            <div 
              className="mx-auto rounded-lg shadow-lg p-12 max-w-4xl"
              style={{ 
                backgroundColor: 'white',
                minHeight: '11in',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
              }}
            >
              {/* Document Header */}
              <div className="mb-8">
                <div 
                  className="text-sm text-gray-500 mb-6 px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => setDate(e.currentTarget.textContent || "")}
                >
                  {date}
                </div>
                <div className="text-sm mb-6 space-y-1">
                  <div 
                    className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => setRecipientName(e.currentTarget.textContent || "")}
                  >
                    {recipientName}
                  </div>
                  <div 
                    className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => setRecipientDept(e.currentTarget.textContent || "")}
                  >
                    {recipientDept}
                  </div>
                  <div 
                    className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => setRecipientAddress1(e.currentTarget.textContent || "")}
                  >
                    {recipientAddress1}
                  </div>
                  <div 
                    className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => setRecipientAddress2(e.currentTarget.textContent || "")}
                  >
                    {recipientAddress2}
                  </div>
                </div>
              </div>

              {/* Subject Line */}
              <div className="mb-6">
                <strong 
                  className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200 inline-block"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => setSubject(e.currentTarget.textContent || "")}
                >
                  {subject}
                </strong>
              </div>

              {/* Letter Body */}
              <div className="space-y-4 leading-relaxed">
                <p 
                  className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => setSalutation(e.currentTarget.textContent || "")}
                >
                  {salutation}
                </p>

                <p 
                  className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => setPara1(e.currentTarget.textContent || "")}
                >
                  {para1}
                </p>

                <p 
                  className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => setPara2(e.currentTarget.textContent || "")}
                >
                  {para2}
                </p>

                <p 
                  className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => setPara3(e.currentTarget.textContent || "")}
                >
                  {para3}
                </p>

                {/* Highlighted Variable */}
                <div className="my-6 p-4 border-l-4 rounded-r" style={{ 
                  backgroundColor: '#FFFBEB', 
                  borderColor: '#F59E0B',
                  position: 'relative'
                }}>
                  <p>
                    <strong>Penalty Payment: </strong>
                    <span 
                      style={{ 
                        backgroundColor: '#FEF3C7',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontWeight: 'bold',
                        border: '1px dashed #F59E0B'
                      }}
                    >
                      {penaltyAmount}
                    </span>
                  </p>
                  <div className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" style={{ color: '#F59E0B' }} />
                    <span>AI-calculated variable</span>
                  </div>
                </div>

                <p 
                  className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => setPara4(e.currentTarget.textContent || "")}
                >
                  {para4}
                </p>

                <p 
                  className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => setPara5(e.currentTarget.textContent || "")}
                >
                  {para5}
                </p>

                <p 
                  className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => setPara6(e.currentTarget.textContent || "")}
                >
                  {para6}
                </p>

                <p 
                  className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => setPara7(e.currentTarget.textContent || "")}
                >
                  {para7}
                </p>

                <p 
                  className="px-2 py-1 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => setPara8(e.currentTarget.textContent || "")}
                >
                  {para8}
                </p>

                <p className="mt-8">Sincerely,</p>

                <div className="mt-12">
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
                </div>
              </div>
            </div>
          </div>

          {/* AI Assistant Panel - Right 30% */}
          <div 
            className="border-l overflow-auto"
            style={{ 
              flex: '0 0 30%',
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

              {/* Warning Card */}
              <div 
                className="bg-white rounded-lg p-4 border-l-4"
                style={{ 
                  borderColor: '#F59E0B',
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div 
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: '#FEF3C7' }}
                  >
                    <AlertTriangle className="w-4 h-4" style={{ color: '#F59E0B' }} />
                  </div>
                  <div>
                    <div className="text-sm mb-1" style={{ color: '#92400E' }}>
                      <strong>Risk Detected</strong>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mb-3">
                  This draft assumes <strong>'Termination for Convenience'</strong>. If <strong>'Cause'</strong> can 
                  be proven, you save $1.5M.
                </p>
                <button 
                  className="text-sm hover:underline flex items-center gap-1"
                  style={{ color: '#F59E0B' }}
                >
                  Review Clause 11? →
                </button>
              </div>

              {/* Tone Check Card */}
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
                    <CheckCircle className="w-4 h-4" style={{ color: '#10B981' }} />
                  </div>
                  <div>
                    <div className="text-sm mb-1" style={{ color: '#065F46' }}>
                      <strong>Tone Check</strong>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-700">
                  Formal & Legalistic
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  ✓ Matches previous correspondence
                </p>
              </div>

              {/* AI Insights */}
              <div 
                className="bg-white rounded-lg p-4"
                style={{ boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}
              >
                <div className="text-sm mb-3" style={{ color: '#0B1821' }}>
                  <strong>Document Insights</strong>
                </div>
                <div className="space-y-3 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>Readability Score:</span>
                    <span className="text-gray-900">Legal (Grade 14)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Word Count:</span>
                    <span className="text-gray-900">342</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Clauses Referenced:</span>
                    <span className="text-gray-900">3</span>
                  </div>
                  <div className="flex justify-between">
                    <span>AI Confidence:</span>
                    <span style={{ color: '#10B981' }}>94%</span>
                  </div>
                </div>
              </div>

              {/* Suggestions */}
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
                    <strong>AI Suggestion</strong>
                  </div>
                </div>
                <p className="text-xs text-gray-700">
                  Consider adding a reference to the transition support timeline discussed in your 
                  October meeting notes to strengthen the cooperative tone.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Fixed Footer Action Bar */}
        <div 
          className="border-t px-8 py-4 flex items-center justify-between"
          style={{ 
            backgroundColor: 'white', 
            borderColor: '#E5E7EB',
            boxShadow: '0 -4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}
        >
          <div className="flex items-center gap-3">
            <CheckCircle className="w-5 h-5" style={{ color: '#10B981' }} />
            <div>
              <div className="text-sm" style={{ color: '#0B1821' }}>
                <strong>Document Ready</strong>
              </div>
              <div className="text-xs text-gray-500">
                All checks passed • Last edited {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
          <Button
            className="px-8"
            style={{ 
              backgroundColor: '#818BFB',
              color: 'white'
            }}
            onClick={handleFinalize}
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Finalize & Send
          </Button>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div 
          className="fixed inset-0 flex items-center justify-center z-50"
          style={{ backgroundColor: 'rgba(11, 24, 33, 0.6)' }}
        >
          <div 
            className="bg-white rounded-lg shadow-2xl max-w-md w-full mx-4"
            style={{ 
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.1)'
            }}
          >
            {/* Modal Header */}
            <div 
              className="px-6 py-5 border-b flex items-center gap-3"
              style={{ borderColor: '#E5E7EB' }}
            >
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: '#D1FAE5' }}
              >
                <CheckCircle className="w-6 h-6" style={{ color: '#10B981' }} />
              </div>
              <h2 className="text-lg" style={{ color: '#0B1821' }}>
                <strong>Document Sent Successfully</strong>
              </h2>
            </div>

            {/* Modal Body */}
            <div className="px-6 py-6">
              <p className="text-gray-700 mb-4">
                Your termination notice has been successfully sent to <strong>Legal</strong> for final review and processing.
              </p>
              <div 
                className="rounded-lg p-4 text-sm"
                style={{ backgroundColor: '#F8F9FF', color: '#6B7280' }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="w-4 h-4" style={{ color: '#818BFB' }} />
                  <span style={{ color: '#0B1821' }}><strong>Next Steps:</strong></span>
                </div>
                <ul className="space-y-1 ml-6 list-disc">
                  <li>Legal will review within 24-48 hours</li>
                  <li>You'll receive notification once approved</li>
                  <li>Final document will be sent to Acme Corp</li>
                </ul>
              </div>
            </div>

            {/* Modal Footer */}
            <div 
              className="px-6 py-4 border-t flex justify-end"
              style={{ borderColor: '#E5E7EB', backgroundColor: '#F5F6F6' }}
            >
              <Button
                className="px-6"
                style={{ 
                  backgroundColor: '#818BFB',
                  color: 'white'
                }}
                onClick={() => setShowSuccessModal(false)}
              >
                Got It
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}