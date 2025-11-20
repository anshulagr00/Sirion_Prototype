import { CheckCircle2, Circle, Clock, User, Send, Target, Mail, FileText, Calendar } from "lucide-react";
import { motion } from "motion/react";

export function NegotiationStatusHub() {
  const steps = [
    {
      id: 1,
      title: "Strategy Defined",
      description: "AI recommended Strategy C: Dynamic Pricing",
      status: "completed",
      timestamp: "10 mins ago",
      user: "SOESA AI Agent",
      icon: Target
    },
    {
      id: 2,
      title: "Proposal Review",
      description: "Manual review and approval completed",
      status: "completed",
      timestamp: "2 mins ago",
      user: "VP Procurement",
      icon: User
    },
    {
      id: 3,
      title: "Proposal Sent",
      description: "Email delivered to contracts@acmecorp.com",
      status: "completed",
      timestamp: "Just now",
      user: "System",
      icon: Send
    },
    {
      id: 4,
      title: "Supplier Response",
      description: "Awaiting counter-offer from Acme Corp",
      status: "active",
      timestamp: "Est. response in 3 days",
      user: null,
      icon: Mail
    }
  ];

  return (
    <motion.div 
      className="flex-1 flex flex-col overflow-hidden"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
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
                style={{ backgroundColor: '#0D5E68' }}
              >
                <FileText className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl" style={{ color: '#0B1821' }}>
                Active Negotiation: Acme Corp
              </h1>
              
              {/* Pulsing Status Badge */}
              <motion.div 
                className="px-4 py-2 rounded-full text-sm flex items-center gap-2"
                style={{ 
                  backgroundColor: '#FEF3C7', 
                  color: '#92400E',
                  border: '1px solid #FCD34D'
                }}
                animate={{ 
                  boxShadow: [
                    '0 0 0 0 rgba(252, 211, 77, 0.4)',
                    '0 0 0 8px rgba(252, 211, 77, 0)',
                    '0 0 0 0 rgba(252, 211, 77, 0)'
                  ]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <motion.div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: '#F59E0B' }}
                  animate={{
                    scale: [1, 1.2, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                Awaiting Counter-Offer
              </motion.div>
            </div>
            <p className="text-gray-600">
              Contract #8821 - Strategy C: Dynamic Pricing Model
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-8" style={{ backgroundColor: '#F5F7FA' }}>
        <div className="max-w-4xl mx-auto">
          
          {/* Timeline Header */}
          <div className="mb-8">
            <h2 className="text-lg mb-2" style={{ color: '#0B1821' }}>
              Negotiation Timeline
            </h2>
            <p className="text-sm text-gray-600">
              Track the progress of your negotiation workflow from strategy definition to final agreement
            </p>
          </div>

          {/* Vertical Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div 
              className="absolute left-[19px] top-0 bottom-0 w-0.5"
              style={{ backgroundColor: '#E5E7EB' }}
            />

            {/* Timeline Steps */}
            <div className="space-y-6">
              {steps.map((step, index) => {
                const StepIcon = step.icon;
                const isCompleted = step.status === 'completed';
                const isActive = step.status === 'active';

                return (
                  <motion.div
                    key={step.id}
                    className="relative flex gap-6"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                  >
                    {/* Timeline Icon */}
                    <div className="flex-shrink-0 relative z-10">
                      {isCompleted && (
                        <div 
                          className="w-10 h-10 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: '#10B981' }}
                        >
                          <CheckCircle2 className="w-5 h-5 text-white" />
                        </div>
                      )}
                      {isActive && (
                        <motion.div 
                          className="w-10 h-10 rounded-full flex items-center justify-center"
                          style={{ 
                            backgroundColor: '#FCD34D',
                            border: '3px solid #FEF3C7'
                          }}
                          animate={{ 
                            scale: [1, 1.05, 1]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        >
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "linear"
                            }}
                          >
                            <Circle className="w-5 h-5" style={{ color: '#92400E' }} />
                          </motion.div>
                        </motion.div>
                      )}
                    </div>

                    {/* Step Content Card */}
                    <div 
                      className="flex-1 bg-white rounded-lg p-5 border"
                      style={{ 
                        borderColor: isActive ? '#FCD34D' : '#E5E7EB',
                        boxShadow: isActive 
                          ? '0 4px 6px -1px rgba(252, 211, 77, 0.2)' 
                          : '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                      }}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-8 h-8 rounded-lg flex items-center justify-center"
                            style={{ 
                              backgroundColor: isActive ? '#FEF3C7' : '#F3F4F6'
                            }}
                          >
                            <StepIcon 
                              className="w-4 h-4" 
                              style={{ color: isActive ? '#92400E' : '#6B7280' }} 
                            />
                          </div>
                          <div>
                            <h3 
                              className="text-base mb-1"
                              style={{ color: '#0B1821' }}
                            >
                              <strong>{step.title}</strong>
                            </h3>
                            <p className="text-sm text-gray-600">
                              {step.description}
                            </p>
                          </div>
                        </div>
                        {isCompleted && (
                          <div 
                            className="px-3 py-1 rounded-full text-xs"
                            style={{ backgroundColor: '#D1FAE5', color: '#065F46' }}
                          >
                            Complete
                          </div>
                        )}
                        {isActive && (
                          <div 
                            className="px-3 py-1 rounded-full text-xs"
                            style={{ backgroundColor: '#FEF3C7', color: '#92400E' }}
                          >
                            In Progress
                          </div>
                        )}
                      </div>

                      {/* Metadata */}
                      <div className="flex items-center gap-6 pt-3 border-t text-xs text-gray-500" style={{ borderColor: '#F3F4F6' }}>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{step.timestamp}</span>
                        </div>
                        {step.user && (
                          <div className="flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5" />
                            <span>{step.user}</span>
                          </div>
                        )}
                      </div>

                      {/* Active Step Additional Info */}
                      {isActive && (
                        <motion.div 
                          className="mt-4 pt-4 border-t"
                          style={{ borderColor: '#FCD34D' }}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          transition={{ delay: 0.5 }}
                        >
                          <div className="grid grid-cols-3 gap-4 text-xs">
                            <div>
                              <div className="text-gray-500 mb-1">Expected Response Date</div>
                              <div className="flex items-center gap-1.5 text-gray-900">
                                <Calendar className="w-3.5 h-3.5" />
                                <span>Nov 23, 2025</span>
                              </div>
                            </div>
                            <div>
                              <div className="text-gray-500 mb-1">Contact</div>
                              <div className="text-gray-900">contracts@acmecorp.com</div>
                            </div>
                            <div>
                              <div className="text-gray-500 mb-1">Auto-Follow-Up</div>
                              <div className="text-gray-900">In 48 hours</div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Next Steps Card */}
          <motion.div 
            className="mt-8 rounded-lg p-6"
            style={{ 
              backgroundColor: '#F8F9FF',
              border: '2px solid #818BFB'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex items-start gap-3">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: '#818BFB' }}
              >
                <Target className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-base mb-2" style={{ color: '#0B1821' }}>
                  <strong>What Happens Next?</strong>
                </h3>
                <div className="space-y-2 text-sm text-gray-700">
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: '#818BFB' }} />
                    <span>
                      Sirion will monitor the supplier's email response and automatically parse any counter-offers
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: '#818BFB' }} />
                    <span>
                      If no response is received within 48 hours, an automated follow-up will be sent
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: '#818BFB' }} />
                    <span>
                      You'll receive a notification as soon as Acme Corp responds with their position
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Summary Metrics */}
          <div className="grid grid-cols-3 gap-6 mt-8">
            <motion.div 
              className="bg-white rounded-lg p-5"
              style={{ boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <div className="text-xs text-gray-500 mb-1">Total Value at Stake</div>
              <div className="text-2xl" style={{ color: '#0D5E68' }}>
                <strong>$4.0M</strong>
              </div>
              <div className="text-xs text-gray-500 mt-1">Annual savings potential</div>
            </motion.div>

            <motion.div 
              className="bg-white rounded-lg p-5"
              style={{ boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <div className="text-xs text-gray-500 mb-1">Acceptance Likelihood</div>
              <div className="text-2xl" style={{ color: '#818BFB' }}>
                <strong>78%</strong>
              </div>
              <div className="text-xs text-gray-500 mt-1">Based on AI analysis</div>
            </motion.div>

            <motion.div 
              className="bg-white rounded-lg p-5"
              style={{ boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <div className="text-xs text-gray-500 mb-1">Expected Timeline</div>
              <div className="text-2xl" style={{ color: '#6B7280' }}>
                <strong>45-60d</strong>
              </div>
              <div className="text-xs text-gray-500 mt-1">Until final agreement</div>
            </motion.div>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
