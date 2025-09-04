'use client';

import { Identity, Avatar, Name, Address } from '@coinbase/onchainkit/identity';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { useAccount } from 'wagmi';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { address } = useAccount();
  
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-white/10">
      <div className="container max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={onMenuClick}
              className="text-white hover:text-white/80 transition-colors lg:hidden"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
                <span className="text-white text-sm">💖</span>
              </div>
              <span className="text-xl font-bold text-white">HealthNavi</span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-6">
            <a href="#" className="text-white/70 hover:text-white transition-colors">Insurance Aid</a>
            <a href="#" className="text-white/70 hover:text-white transition-colors">Programs</a>
            <a href="#" className="text-white/70 hover:text-white transition-colors">Community</a>
            <a href="#" className="text-white/70 hover:text-white transition-colors">Aid Programs</a>
          </nav>

          <div className="flex items-center gap-3">
            <ConnectWallet />
            {address && (
              <div className="hidden md:block">
                <Identity address={address}>
                  <Avatar />
                  <Name />
                  <Address />
                </Identity>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
