'use client';

import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AgentChat } from './components/AgentChat';
import { QuickActions } from './components/QuickActions';
import { Sidebar } from './components/Sidebar';

export default function HomePage() {
  const [showChat, setShowChat] = useState(false);
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleQuickAction = (action: string, query: string) => {
    setSelectedAction(action);
    setShowChat(true);
  };

  return (
    <div className="min-h-screen relative">
      <div className="floating-elements" />
      
      <Header onMenuClick={() => setSidebarOpen(true)} />
      
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />
      
      <main className="container max-w-6xl mx-auto px-4 pt-20">
        {!showChat ? (
          <>
            <HeroSection onStartChat={() => setShowChat(true)} />
            <QuickActions onActionClick={handleQuickAction} />
          </>
        ) : (
          <div className="py-8">
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={() => setShowChat(false)}
                className="flex items-center gap-2 text-white/70 hover:text-white transition-colors duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back
              </button>
              <h1 className="text-2xl font-bold text-white">AI Health Assistant</h1>
            </div>
            <AgentChat initialAction={selectedAction} />
          </div>
        )}
      </main>
    </div>
  );
}
