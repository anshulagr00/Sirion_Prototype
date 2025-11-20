import { ChevronRight, User } from "lucide-react";

export function Header() {
  const breadcrumbs = [
    "Suppliers",
    "Acme Corp",
    "Contract #8821",
    "Remediation Analysis"
  ];

  return (
    <header className="border-b bg-white px-8 py-4" style={{ borderColor: '#E5E7EB' }}>
      <div className="flex items-center justify-between">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2">
          {breadcrumbs.map((crumb, index) => (
            <div key={index} className="flex items-center gap-2">
              <span
                className={index === breadcrumbs.length - 1 ? '' : 'text-gray-500'}
                style={index === breadcrumbs.length - 1 ? { color: '#0D5E68' } : {}}
              >
                {crumb}
              </span>
              {index < breadcrumbs.length - 1 && (
                <ChevronRight className="w-4 h-4 text-gray-400" />
              )}
            </div>
          ))}
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-gray-900">VP Procurement</div>
            <div className="text-xs text-gray-500">Sarah Mitchell</div>
          </div>
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white"
            style={{ backgroundColor: '#0D5E68' }}
          >
            <User className="w-5 h-5" />
          </div>
        </div>
      </div>
    </header>
  );
}
