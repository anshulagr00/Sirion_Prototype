import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Sparkles, FileText } from "lucide-react";

interface TerminationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigateToEditor?: () => void;
}

export function TerminationModal({ open, onOpenChange, onNavigateToEditor }: TerminationModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent 
        className="p-0 overflow-hidden" 
        style={{ 
          width: '600px', 
          maxWidth: '600px',
          height: '500px',
          maxHeight: '500px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4), 0 10px 20px -5px rgba(0, 0, 0, 0.3)'
        }}
      >
        <DialogHeader className="px-6 pt-6 pb-4" style={{ borderBottom: '1px solid #E5E7EB' }}>
          <DialogTitle style={{ color: '#0B1821', fontSize: '20px' }}>
            Generate Termination Notice
          </DialogTitle>
          <DialogDescription className="sr-only">
            Review and send the formal termination notice for Contract #8821 with Acme Corporation
          </DialogDescription>
        </DialogHeader>

        {/* Letter Preview in Light Grey Box */}
        <div 
          className="mx-6 my-4 p-4 rounded-lg overflow-y-auto" 
          style={{ 
            backgroundColor: '#F5F6F6', 
            height: '300px',
            border: '1px solid #E5E7EB'
          }}
        >
          <div className="text-sm space-y-3 leading-relaxed" style={{ color: '#0B1821' }}>
            <div className="text-xs text-gray-500 mb-2">November 20, 2025</div>
            
            <div>
              <strong>RE: Notice of Termination for Convenience (Clause 14.2)</strong>
            </div>

            <div>
              Contract #8821 - Acme Corporation
            </div>

            <p>
              Dear Contract Administrator,
            </p>

            <p>
              Pursuant to Clause 14.2 (Termination for Convenience) of Contract #8821 dated March 15, 2023, 
              this letter serves as formal notice of our intention to terminate the above-referenced agreement.
            </p>

            <p>
              In accordance with the contractual terms, we are providing the required{' '}
              <strong style={{ color: '#EF4444' }}>60 Days Notice</strong>, with the effective termination 
              date being January 19, 2026.
            </p>

            <div className="my-3 p-3 rounded" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB' }}>
              <div className="text-xs mb-2" style={{ color: '#6B7280' }}>PENALTY CALCULATION</div>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span>Early Termination Fee:</span>
                  <span>$850,000</span>
                </div>
                <div className="flex justify-between">
                  <span>Inventory Write-off:</span>
                  <span>$450,000</span>
                </div>
                <div className="flex justify-between">
                  <span>Transition Costs:</span>
                  <span>$200,000</span>
                </div>
                <div className="flex justify-between border-t pt-1 mt-1" style={{ borderColor: '#E5E7EB' }}>
                  <strong>Total Penalty:</strong>
                  <strong style={{ color: '#EF4444' }}>$1.5M Penalty</strong>
                </div>
              </div>
            </div>

            <p>
              We request that you acknowledge receipt of this notice within five (5) business days and 
              coordinate with our procurement team to establish a transition plan.
            </p>

            <p>
              We appreciate your cooperation during this transition period.
            </p>

            <p>Sincerely,</p>

            <div className="mt-4">
              <div>Sarah Mitchell</div>
              <div className="text-xs text-gray-600">VP Procurement</div>
            </div>
          </div>
        </div>

        <DialogFooter className="px-6 pb-6 gap-3" style={{ borderTop: '1px solid #E5E7EB', paddingTop: '16px' }}>
          <Button
            variant="outline"
            onClick={() => {
              onNavigateToEditor?.();
              onOpenChange(false);
            }}
            className="flex-1"
            style={{ borderColor: '#D1D5DB', color: '#6B7280' }}
          >
            Edit Draft
          </Button>
          <Button
            className="flex-1 hover:opacity-90"
            style={{ backgroundColor: '#818BFB', color: 'white' }}
            onClick={() => {
              alert('Draft sent to Legal Department for review');
              onOpenChange(false);
            }}
          >
            Send to Legal
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}