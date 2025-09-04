'use client';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const menuItems = [
    { id: 'insurance', label: 'Insurance Aid', icon: '🏥' },
    { id: 'programs', label: 'Aid Programs', icon: '💰' },
    { id: 'community', label: 'Community Services', icon: '🏘️' },
    { id: 'resources', label: 'Health Resources', icon: '📚' }
  ];

  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        onClick={onClose}
      />
      
      <div className="fixed top-0 right-0 h-full w-80 glass-effect z-50 transform transition-transform duration-300 lg:hidden">
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-white">Menu</h2>
            <button 
              onClick={onClose}
              className="text-white/70 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="space-y-4">
            {menuItems.map((item) => (
              <a
                key={item.id}
                href="#"
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors p-3 rounded-lg hover:bg-white/10"
              >
                <span className="text-xl">{item.icon}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="mt-12 p-4 glass-effect rounded-lg">
            <div className="text-center">
              <div className="text-2xl mb-2">💡</div>
              <h3 className="text-white font-semibold mb-2">Need Help?</h3>
              <p className="text-white/70 text-sm">
                Ask our AI assistant any health-related question to get personalized guidance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
