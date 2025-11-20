import { LayoutDashboard, FileText, AlertTriangle, Wrench, Edit3, Target, Mail, Activity } from "lucide-react";

interface SidebarProps {
  activeTab?: string;
  onViewChange?: (view: 'dashboard' | 'editor' | 'renegotiation' | 'review' | 'status') => void;
}

export function Sidebar({ activeTab = "Strategic Remediation", onViewChange }: SidebarProps) {
  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard, active: false, view: 'dashboard' as const },
    { name: "Contract Repository", icon: FileText, active: false, view: 'dashboard' as const },
    { name: "Supplier Risk", icon: AlertTriangle, active: false, view: 'dashboard' as const },
    { name: "Strategic Remediation", icon: Wrench, active: activeTab === "Strategic Remediation", view: 'dashboard' as const },
    { name: "Renegotiation Builder", icon: Target, active: activeTab === "Renegotiation Builder", view: 'renegotiation' as const },
    { name: "Review Proposal", icon: Mail, active: activeTab === "Review Proposal", view: 'review' as const },
    { name: "Negotiation Status", icon: Activity, active: activeTab === "Negotiation Status", view: 'status' as const },
    { name: "Document Editor", icon: Edit3, active: activeTab === "Document Editor", view: 'editor' as const },
  ];

  return (
    <div className="w-64 flex flex-col" style={{ backgroundColor: '#0B1821' }}>
      {/* Logo Section */}
      <div className="p-6 border-b" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
        <h1 className="text-white text-2xl tracking-tight">Sirion</h1>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.name}>
                <button
                  onClick={() => onViewChange?.(item.view)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    item.active
                      ? 'text-white'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                  style={item.active ? { backgroundColor: '#818BFB' } : {}}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
        <div className="text-gray-500 text-xs px-4">
          Sirion CLM Platform
          <br />
          Version 4.2.1
        </div>
      </div>
    </div>
  );
}