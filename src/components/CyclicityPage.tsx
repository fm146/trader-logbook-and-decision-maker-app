import React, { useState } from 'react';
import { ArrowLeft, TrendingUp, ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { useTradingData } from '../lib/tradingContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

export function CyclicityPage() {
  const { cyclicityData } = useTradingData();
  const [selectedTicker, setSelectedTicker] = useState<string | null>(null);

  const tickers = Object.keys(cyclicityData);

  if (selectedTicker && cyclicityData[selectedTicker]) {
    const data = cyclicityData[selectedTicker];
    
    // Transform data for chart
    const chartData = data.timeData.map(item => ({
      time: item.time || item.date,
      direction: item.direction?.toLowerCase() === 'up' ? 1 : -1,
      directionLabel: item.direction,
    }));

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
              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <h2 className="text-white">{selectedTicker}</h2>
                <p className="text-white/60">Cyclicity Analysis</p>
              </div>
            </div>

            {/* Direction Summary */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <ArrowUp className="w-5 h-5 text-green-400" />
                  <span className="text-white/90">Uptrend</span>
                </div>
                <p className="text-green-400">
                  {chartData.filter(d => d.direction > 0).length} periode
                </p>
              </div>
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <ArrowDown className="w-5 h-5 text-red-400" />
                  <span className="text-white/90">Downtrend</span>
                </div>
                <p className="text-red-400">
                  {chartData.filter(d => d.direction < 0).length} periode
                </p>
              </div>
            </div>

            {/* Chart */}
            <div className="bg-white/5 rounded-xl p-4">
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis 
                    dataKey="time" 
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
                    formatter={(value: any, name: any, props: any) => [
                      props.payload.directionLabel || (value > 0 ? 'UP' : 'DOWN'),
                      'Direction'
                    ]}
                  />
                  <Legend wrapperStyle={{ color: '#fff' }} />
                  <Bar dataKey="direction" name="Direction">
                    {chartData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.direction > 0 ? '#22c55e' : '#ef4444'} 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Data Table */}
            <div className="mt-6">
              <h3 className="text-white/90 mb-3">Cycle Data</h3>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {data.timeData.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10"
                  >
                    <span className="text-white/80">{item.time || item.date}</span>
                    <div className="flex items-center gap-2">
                      {item.direction?.toLowerCase() === 'up' ? (
                        <>
                          <ArrowUp className="w-4 h-4 text-green-400" />
                          <span className="text-green-400">UP</span>
                        </>
                      ) : (
                        <>
                          <ArrowDown className="w-4 h-4 text-red-400" />
                          <span className="text-red-400">DOWN</span>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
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
          <h1 className="text-white mb-2">Cyclicity</h1>
          <p className="text-white/60">Pilih ticker untuk melihat analisis</p>
        </div>

        <div className="space-y-3">
          {tickers.length === 0 ? (
            <Card className="glass-card p-8 border-white/10 text-center">
              <p className="text-white/60">Belum ada data cyclicity</p>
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
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <h3 className="text-white">{ticker}</h3>
                      <p className="text-white/60 text-sm">
                        {cyclicityData[ticker].timeData.length} data points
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
