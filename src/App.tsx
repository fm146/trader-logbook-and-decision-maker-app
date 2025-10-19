import React, { useState } from 'react';
import { Upload, TrendingUp, Activity, Calculator, Lightbulb, BookOpen } from 'lucide-react';
import { TradingProvider } from './lib/tradingContext';
import { CSVLoader } from './components/CSVLoader';
import { SeasonalityPage } from './components/SeasonalityPage';
import { CyclicityPage } from './components/CyclicityPage';
import { GannCalculator } from './components/GannCalculator';
import { DecisionMaker } from './components/DecisionMaker';
import { TradeLog } from './components/TradeLog';
import { Toaster } from './components/ui/sonner';

type Page = 'csv' | 'seasonality' | 'cyclicity' | 'gann' | 'decision' | 'log';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('decision');

  const renderPage = () => {
    switch (currentPage) {
      case 'csv':
        return <CSVLoader />;
      case 'seasonality':
        return <SeasonalityPage />;
      case 'cyclicity':
        return <CyclicityPage />;
      case 'gann':
        return <GannCalculator />;
      case 'decision':
        return <DecisionMaker />;
      case 'log':
        return <TradeLog />;
      default:
        return <DecisionMaker />;
    }
  };

  const mainNavItems = [
    { id: 'csv' as Page, icon: Upload, label: 'CSV' },
    { id: 'seasonality' as Page, icon: TrendingUp, label: 'Season' },
    { id: 'cyclicity' as Page, icon: Activity, label: 'Cycle' },
    { id: 'gann' as Page, icon: Calculator, label: 'Gann' },
    { id: 'decision' as Page, icon: Lightbulb, label: 'Decision' },
  ];

  const logNavItem = { id: 'log' as Page, icon: BookOpen, label: 'Log' };

  return (
    <TradingProvider>
      <div className="dark gradient-bg-dark">
        <main className="relative">
          {renderPage()}
        </main>

        {/* Bottom Navigation - Pill Style */}
        <nav className="fixed bottom-4 left-0 right-0 z-50 px-4">
          <div className="flex items-center justify-center gap-3">
            {/* Main Navigation Pills */}
            <div className="glass-nav-pill px-3 py-2 rounded-full">
              <div className="flex items-center gap-1">
                {mainNavItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setCurrentPage(item.id)}
                      className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-full transition-all ${
                        isActive
                          ? 'text-white bg-white/25 shadow-lg'
                          : 'text-white/70 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110' : ''}`} />
                      <span className="text-[10px] whitespace-nowrap">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Log Button - Separated */}
            <button
              onClick={() => setCurrentPage('log')}
              className={`glass-nav-pill w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                currentPage === 'log'
                  ? 'text-white bg-white/25 shadow-lg scale-110'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <BookOpen className="w-6 h-6" />
            </button>
          </div>
        </nav>

        <Toaster 
          theme="dark"
          position="top-center"
          toastOptions={{
            style: {
              background: 'rgba(0, 0, 0, 0.9)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#fff',
            },
          }}
        />
      </div>
    </TradingProvider>
  );
}
