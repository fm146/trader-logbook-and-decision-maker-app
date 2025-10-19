import React, { useState } from 'react';
import { ArrowLeft, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { useTradingData } from '../lib/tradingContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';

export function SeasonalityPage() {
  const { seasonalityData } = useTradingData();
  const [selectedTicker, setSelectedTicker] = useState<string | null>(null);

  const tickers = Object.keys(seasonalityData);

  if (selectedTicker && seasonalityData[selectedTicker]) {
    const data = seasonalityData[selectedTicker];
    
    return (
      <div className="min-h-screen p-6 pb-24">
        <div className="max-w-4xl mx-auto">
          <Button
            onClick={() => setSelectedTicker(null)}
            variant="ghost"
            className="mb-6 text-white/80 hover:text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali
          </Button>

          <Card className="glass-card p-6 border-white/10 mb-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h2 className="text-white">{selectedTicker}</h2>
                <p className="text-white/60">Seasonality Analysis</p>
              </div>
            </div>

            {/* SR Levels */}
            <div className="mb-6">
              <h3 className="text-white/90 mb-3">Support & Resistance Levels</h3>
              <div className="flex flex-wrap gap-2">
                {data.srLevels.map((level, index) => (
                  <div
                    key={index}
                    className="px-3 py-1 rounded-lg bg-white/10 border border-white/20 text-white/90 text-sm"
                  >
                    ${level.toFixed(2)}
                  </div>
                ))}
              </div>
            </div>

            {/* Chart */}
            <div className="bg-white/5 rounded-xl p-4">
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={data.transformedData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis 
                    dataKey="date" 
                    stroke="rgba(255,255,255,0.5)"
                    tick={{ fill: 'rgba(255,255,255,0.7)' }}
                  />
                  <YAxis 
                    stroke="rgba(255,255,255,0.5)"
                    tick={{ fill: 'rgba(255,255,255,0.7)' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(0,0,0,0.8)', 
                      border: '1px solid rgba(255,255,255,0.2)',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                  />
                  <Legend wrapperStyle={{ color: '#fff' }} />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#a855f7" 
                    strokeWidth={2}
                    dot={{ fill: '#a855f7', r: 4 }}
                  />
                  {data.srLevels.map((level, index) => (
                    <ReferenceLine
                      key={index}
                      y={level}
                      stroke={index % 2 === 0 ? '#22c55e' : '#ef4444'}
                      strokeDasharray="3 3"
                      label={{ 
                        value: `$${level.toFixed(2)}`, 
                        fill: '#fff',
                        fontSize: 12
                      }}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 pb-24">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-white mb-2">Seasonality</h1>
          <p className="text-white/60">Pilih ticker untuk melihat analisis</p>
        </div>

        <div className="space-y-3">
          {tickers.length === 0 ? (
            <Card className="glass-card p-8 border-white/10 text-center">
              <p className="text-white/60">Belum ada data seasonality</p>
              <p className="text-white/40 text-sm mt-2">Upload data melalui CSV Loader</p>
            </Card>
          ) : (
            tickers.map(ticker => (
              <Card
                key={ticker}
                onClick={() => setSelectedTicker(ticker)}
                className="glass-card p-4 border-white/10 cursor-pointer hover:bg-white/10 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-white">{ticker}</h3>
                      <p className="text-white/60 text-sm">
                        {seasonalityData[ticker].srLevels.length} SR Levels
                      </p>
                    </div>
                  </div>
                  <ArrowLeft className="w-5 h-5 text-white/40 rotate-180" />
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
