'use client';

interface HeroSectionProps {
  onStartChat: () => void;
}

export function HeroSection({ onStartChat }: HeroSectionProps) {
  return (
    <section className="py-16 text-center">
      <div className="relative">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
          HealthNavi
        </h1>
        
        <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
          Your AI-powered health navigator to find affordable healthcare providers, understand your insurance, 
          and discover aid programs in your community.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button
            onClick={onStartChat}
            className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-white/90 transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            Start AI Chat
          </button>
          
          <div className="flex items-center gap-2 text-white/70">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
            <span className="text-sm">Powered by AI</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="glass-effect rounded-lg p-6 text-left">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center text-2xl">
                🏥
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">Find Affordable Care</h3>
                <p className="text-white/70 text-sm mb-4">
                  Discover healthcare providers accepting Medicaid or offering sliding scale fees near you.
                </p>
                <div className="bg-white/10 rounded-lg p-3 text-white/80 text-sm">
                  "Find a pediatrician near me who accepts Medicaid"
                </div>
              </div>
            </div>
          </div>

          <div className="glass-effect rounded-lg p-6 text-left">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center text-2xl">
                📊
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">Understand Insurance</h3>
                <p className="text-white/70 text-sm mb-4">
                  Get clear explanations of your coverage, deductibles, and co-pays in simple terms.
                </p>
                <div className="bg-white/10 rounded-lg p-3 text-white/80 text-sm">
                  "Explain my insurance plan coverage"
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
