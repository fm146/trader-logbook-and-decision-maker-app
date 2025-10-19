import React from 'react';
import { Lightbulb, TrendingUp, ArrowUp, ArrowDown, Target } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { useTradingData } from '../lib/tradingContext';

export function DecisionMaker() {
  const { seasonalityData, cyclicityData, gannCalculations } = useTradingData();
  
  const today = new Date().toISOString().split('T')[0];
  const dayOfWeek = new Date().toLocaleDateString('id-ID', { weekday: 'long' });

  // Get today's Gann calculations
  const todayCalculations = gannCalculations.filter(calc => calc.date === today);

  // Get all tickers that have data
  const allTickers = new Set([
    ...Object.keys(seasonalityData),
    ...Object.keys(cyclicityData),
    ...todayCalculations.map(c => c.ticker),
  ]);

  const getTickerDecision = (ticker: string) => {
    const seasonality = seasonalityData[ticker];
    const cyclicity = cyclicityData[ticker];
    const gann = todayCalculations.find(c => c.ticker === ticker);

    return {
      ticker,
      hasSeasonality: !!seasonality,
      hasCyclicity: !!cyclicity,
      hasGann: !!gann,
      srLevels: seasonality?.srLevels || [],
      cyclicityDirection: cyclicity?.timeData[0]?.direction || null,
      priceTarget: gann?.priceTarget || null,
    };
  };

  const decisions = Array.from(allTickers).map(getTickerDecision);

  return (
    <div className="min-h-screen p-6 pb-24">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-white mb-2">Decision Maker</h1>
          <p className="text-white/60">Trading insights untuk hari ini</p>
          <p className="text-white/80 mt-2">{dayOfWeek}, {new Date().toLocaleDateString('id-ID')}</p>
        </div>

        {decisions.length === 0 ? (
          <Card className="glass-card p-8 border-white/10 text-center">
            <Lightbulb className="w-12 h-12 text-white/40 mx-auto mb-4" />
            <p className="text-white/60">Belum ada data untuk analisis</p>
            <p className="text-white/40 text-sm mt-2">
              Upload data dan buat Gann calculations untuk melihat trading insights
            </p>
          </Card>
        ) : (
          <div className="space-y-4">
            {decisions.map((decision) => (
              <Card
                key={decision.ticker}
                className="glass-card p-6 border-white/10 hover:bg-white/5 transition-all"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h2 className="text-white">{decision.ticker}</h2>
                      <div className="flex gap-2 mt-1">
                        {decision.hasSeasonality && (
                          <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30 text-xs">
                            Seasonality
                          </Badge>
                        )}
                        {decision.hasCyclicity && (
                          <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                            Cyclicity
                          </Badge>
                        )}
                        {decision.hasGann && (
                          <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">
                            Gann
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Data Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Seasonality */}
                  {decision.hasSeasonality && (
                    <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-4">
                      <p className="text-purple-400 text-sm mb-2">S&R Levels</p>
                      <div className="flex flex-wrap gap-1">
                        {decision.srLevels.slice(0, 3).map((level, idx) => (
                          <span key={idx} className="text-white/90 text-xs px-2 py-1 bg-white/10 rounded">
                            ${level.toFixed(2)}
                          </span>
                        ))}
                        {decision.srLevels.length > 3 && (
                          <span className="text-white/60 text-xs px-2 py-1">
                            +{decision.srLevels.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Cyclicity */}
                  {decision.hasCyclicity && decision.cyclicityDirection && (
                    <div className={`border rounded-xl p-4 ${
                      decision.cyclicityDirection.toLowerCase() === 'up'
                        ? 'bg-green-500/10 border-green-500/20'
                        : 'bg-red-500/10 border-red-500/20'
                    }`}>
                      <p className={`text-sm mb-2 ${
                        decision.cyclicityDirection.toLowerCase() === 'up'
                          ? 'text-green-400'
                          : 'text-red-400'
                      }`}>
                        Cycle Direction
                      </p>
                      <div className="flex items-center gap-2">
                        {decision.cyclicityDirection.toLowerCase() === 'up' ? (
                          <>
                            <ArrowUp className="w-5 h-5 text-green-400" />
                            <span className="text-green-400">UPTREND</span>
                          </>
                        ) : (
                          <>
                            <ArrowDown className="w-5 h-5 text-red-400" />
                            <span className="text-red-400">DOWNTREND</span>
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Gann Price Target */}
                  {decision.hasGann && decision.priceTarget && (
                    <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="w-4 h-4 text-blue-400" />
                        <p className="text-blue-400 text-sm">Price Target</p>
                      </div>
                      <p className="text-white text-xl">
                        ${decision.priceTarget.toFixed(2)}
                      </p>
                    </div>
                  )}
                </div>

                {/* Trading Signal */}
                {decision.hasCyclicity && decision.hasGann && (
                  <div className="mt-4 p-4 bg-white/5 rounded-xl border border-white/10">
                    <div className="flex items-center gap-2 mb-2">
                      <Lightbulb className="w-4 h-4 text-yellow-400" />
                      <span className="text-yellow-400 text-sm">Trading Signal</span>
                    </div>
                    <p className="text-white/80 text-sm">
                      {decision.cyclicityDirection?.toLowerCase() === 'up'
                        ? `Potensi LONG dengan target $${decision.priceTarget?.toFixed(2)}`
                        : `Potensi SHORT dengan target $${decision.priceTarget?.toFixed(2)}`
                      }
                    </p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}

        {/* Daily Summary */}
        <Card className="glass-card p-6 border-white/10 bg-gradient-to-br from-blue-500/10 to-purple-500/10">
          <h3 className="text-white/90 mb-4">Daily Summary</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-white/60 text-sm mb-1">Total Tickers</p>
              <p className="text-white text-2xl">{decisions.length}</p>
            </div>
            <div>
              <p className="text-white/60 text-sm mb-1">Uptrend</p>
              <p className="text-green-400 text-2xl">
                {decisions.filter(d => d.cyclicityDirection?.toLowerCase() === 'up').length}
              </p>
            </div>
            <div>
              <p className="text-white/60 text-sm mb-1">Downtrend</p>
              <p className="text-red-400 text-2xl">
                {decisions.filter(d => d.cyclicityDirection?.toLowerCase() === 'down').length}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
