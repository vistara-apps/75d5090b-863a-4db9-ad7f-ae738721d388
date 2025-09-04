'use client';

interface QuickActionsProps {
  onActionClick: (action: string, query: string) => void;
}

export function QuickActions({ onActionClick }: QuickActionsProps) {
  const actions = [
    {
      id: 'find-doctor',
      title: 'Find Doctor',
      description: 'Locate healthcare providers in your area',
      icon: '👨‍⚕️',
      query: 'Help me find a doctor near me who accepts Medicaid or offers sliding scale fees'
    },
    {
      id: 'insurance-help',
      title: 'Insurance Help',
      description: 'Understand your health insurance coverage',
      icon: '📋',
      query: 'Explain my health insurance plan and what it covers'
    },
    {
      id: 'aid-programs',
      title: 'Aid Programs',
      description: 'Discover financial assistance programs',
      icon: '💰',
      query: 'What government and non-profit aid programs are available for low-income families?'
    },
    {
      id: 'community-resources',
      title: 'Community Resources',
      description: 'Find local support services',
      icon: '🏘️',
      query: 'Show me free clinics, food banks, and community services in my area'
    }
  ];

  return (
    <section className="py-12">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-4">How Can We Help?</h2>
        <p className="text-white/70">Choose a category to get started with AI assistance</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={() => onActionClick(action.id, action.query)}
            className="glass-effect rounded-lg p-6 text-left hover:bg-white/20 transition-all duration-200 transform hover:scale-105 group"
          >
            <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-200">
              {action.icon}
            </div>
            <h3 className="text-white font-semibold mb-2">{action.title}</h3>
            <p className="text-white/70 text-sm">{action.description}</p>
          </button>
        ))}
      </div>
    </section>
  );
}
