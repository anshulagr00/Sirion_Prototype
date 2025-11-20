import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { ScenarioComparison } from "./components/ScenarioComparison";
import { DocumentEditor } from "./components/DocumentEditor";
import { RenegotiationBuilder } from "./components/RenegotiationBuilder";
import { ReviewProposal } from "./components/ReviewProposal";
import { NegotiationStatusHub } from "./components/NegotiationStatusHub";
import { useState } from "react";

export default function App() {
  const [view, setView] = useState<'dashboard' | 'editor' | 'renegotiation' | 'review' | 'status'>('dashboard');

  // Document Editor View
  if (view === 'editor') {
    return (
      <div className="flex h-screen" style={{ backgroundColor: '#F5F6F6' }}>
        <Sidebar activeTab="Document Editor" onViewChange={setView} />
        <DocumentEditor />
      </div>
    );
  }

  // Renegotiation Builder View
  if (view === 'renegotiation') {
    return (
      <div className="flex h-screen" style={{ backgroundColor: '#F5F6F6' }}>
        <Sidebar activeTab="Renegotiation Builder" onViewChange={setView} />
        <RenegotiationBuilder onNavigateToReview={() => setView('review')} />
      </div>
    );
  }

  // Review Proposal View
  if (view === 'review') {
    return (
      <div className="flex h-screen" style={{ backgroundColor: '#F5F6F6' }}>
        <Sidebar activeTab="Review Proposal" onViewChange={setView} />
        <ReviewProposal onNavigateToStatus={() => setView('status')} />
      </div>
    );
  }

  // Negotiation Status Hub View
  if (view === 'status') {
    return (
      <div className="flex h-screen" style={{ backgroundColor: '#F5F6F6' }}>
        <Sidebar activeTab="Negotiation Status" onViewChange={setView} />
        <NegotiationStatusHub />
      </div>
    );
  }

  // Dashboard View
  return (
    <div className="flex h-screen" style={{ backgroundColor: '#F5F6F6' }}>
      <Sidebar activeTab="Strategic Remediation" onViewChange={setView} />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-8 overflow-auto" style={{ backgroundColor: '#F5F7FA' }}>
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h2 className="text-2xl mb-2" style={{ color: '#0D5E68' }}>
                Comparative Scenario Risk Dashboard
              </h2>
              <div className="text-gray-600">
                Sirion Optimal Exit Strategy Agent (SOESA)
              </div>
            </div>
            <ScenarioComparison 
              onNavigateToEditor={() => setView('editor')} 
              onNavigateToRenegotiation={() => setView('renegotiation')}
            />
          </div>
        </main>
      </div>
    </div>
  );
}