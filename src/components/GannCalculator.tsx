import React, { useState } from 'react';
import { Calculator, TrendingUp, TrendingDown } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useTradingData } from '../lib/tradingContext';
import { toast } from 'sonner@2.0.3';

const GANN_ANGLES = [
  { name: '1x1 (45°)', value: 1 },
  { name: '1x2 (26.25°)', value: 0.5 },
  { name: '1x3 (18.75°)', value: 0.333 },
  { name: '1x4 (15°)', value: 0.25 },
  { name: '1x8 (7.5°)', value: 0.125 },
  { name: '2x1 (63.75°)', value: 2 },
  { name: '3x1 (71.25°)', value: 3 },
  { name: '4x1 (75°)', value: 4 },
  { name: '8x1 (82.5°)', value: 8 },
];

export function GannCalculator() {
  const { addGannCalculation, gannCalculations } = useTradingData();
  const [ticker, setTicker] = useState('');
  const [basePrice, setBasePrice] = useState('');
  const [priceType, setPriceType] = useState<'high' | 'low'>('high');
  const [t1, setT1] = useState('');
  const [t2, setT2] = useState('');
  const [constant, setConstant] = useState('');
  const [selectedAngle, setSelectedAngle] = useState(1);
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    if (!ticker || !basePrice || !t1 || !t2 || !constant) {
      toast.error('Harap isi semua field');
      return;
    }

    const price = parseFloat(basePrice);
    const time1 = parseFloat(t1);
    const time2 = parseFloat(t2);
    const const_value = parseFloat(constant);

    // Formula: price + (delta_t * constant * gann_angle)
    const deltaT = Math.abs(time2 - time1);
    const priceTarget = price + (deltaT * const_value * selectedAngle);

    setResult(priceTarget);

    // Save calculation
    const calculation = {
      ticker: ticker.toUpperCase(),
      date: new Date().toISOString().split('T')[0],
      priceTarget,
      basePrice: price,
      angle: selectedAngle,
    };
    addGannCalculation(calculation);
    toast.success(`Target harga untuk ${ticker}: $${priceTarget.toFixed(2)}`);
  };

  const reset = () => {
    setTicker('');
    setBasePrice('');
    setT1('');
    setT2('');
    setConstant('');
    setSelectedAngle(1);
    setResult(null);
  };

  return (
    <div className="min-h-screen p-6 pb-24">
      <div className="max-w-md mx-auto space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-white mb-2">Gann Calculator</h1>
          <p className="text-white/60">Hitung target harga dengan metode Gann</p>
        </div>

        {/* Calculator Card */}
        <Card className="glass-card p-6 border-white/10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
              <Calculator className="w-5 h-5 text-blue-400" />
            </div>
            <h3 className="text-white">Calculator</h3>
          </div>

          <div className="space-y-4">
            {/* Ticker */}
            <div>
              <Label htmlFor="calc-ticker" className="text-white/90 mb-2 block">
                Ticker Code
              </Label>
              <Input
                id="calc-ticker"
                value={ticker}
                onChange={(e) => setTicker(e.target.value.toUpperCase())}
                placeholder="e.g., AAPL"
                className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
              />
            </div>

            {/* Price Type */}
            <div>
              <Label className="text-white/90 mb-2 block">Price Type</Label>
              <div className="flex gap-2">
                <Button
                  onClick={() => setPriceType('high')}
                  variant={priceType === 'high' ? 'default' : 'outline'}
                  className={priceType === 'high' 
                    ? 'flex-1 bg-green-500/20 border-green-500/40 text-green-400 hover:bg-green-500/30' 
                    : 'flex-1 border-white/20 text-white/70 hover:bg-white/10'
                  }
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  High
                </Button>
                <Button
                  onClick={() => setPriceType('low')}
                  variant={priceType === 'low' ? 'default' : 'outline'}
                  className={priceType === 'low' 
                    ? 'flex-1 bg-red-500/20 border-red-500/40 text-red-400 hover:bg-red-500/30' 
                    : 'flex-1 border-white/20 text-white/70 hover:bg-white/10'
                  }
                >
                  <TrendingDown className="w-4 h-4 mr-2" />
                  Low
                </Button>
              </div>
            </div>

            {/* Base Price */}
            <div>
              <Label htmlFor="base-price" className="text-white/90 mb-2 block">
                Base Price ({priceType === 'high' ? 'High' : 'Low'})
              </Label>
              <Input
                id="base-price"
                type="number"
                value={basePrice}
                onChange={(e) => setBasePrice(e.target.value)}
                placeholder="e.g., 150.50"
                className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
              />
            </div>

            {/* Time Inputs */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="t1" className="text-white/90 mb-2 block">
                  T1 (Start)
                </Label>
                <Input
                  id="t1"
                  type="number"
                  value={t1}
                  onChange={(e) => setT1(e.target.value)}
                  placeholder="e.g., 1"
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
                />
              </div>
              <div>
                <Label htmlFor="t2" className="text-white/90 mb-2 block">
                  T2 (End)
                </Label>
                <Input
                  id="t2"
                  type="number"
                  value={t2}
                  onChange={(e) => setT2(e.target.value)}
                  placeholder="e.g., 10"
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
                />
              </div>
            </div>

            {/* Constant */}
            <div>
              <Label htmlFor="constant" className="text-white/90 mb-2 block">
                Konstanta / Range Harga per T
              </Label>
              <Input
                id="constant"
                type="number"
                value={constant}
                onChange={(e) => setConstant(e.target.value)}
                placeholder="e.g., 0.5"
                step="0.01"
                className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
              />
            </div>

            {/* Gann Angle */}
            <div>
              <Label className="text-white/90 mb-2 block">Gann Angle</Label>
              <Select 
                value={selectedAngle.toString()} 
                onValueChange={(value) => setSelectedAngle(parseFloat(value))}
              >
                <SelectTrigger className="bg-white/5 border-white/10 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-white/10">
                  {GANN_ANGLES.map(angle => (
                    <SelectItem 
                      key={angle.value} 
                      value={angle.value.toString()}
                      className="text-white hover:bg-white/10 focus:bg-white/10"
                    >
                      {angle.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                onClick={calculate}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
              >
                Calculate
              </Button>
              <Button
                onClick={reset}
                variant="outline"
                className="border-white/20 text-white/70 hover:bg-white/10"
              >
                Reset
              </Button>
            </div>
          </div>
        </Card>

        {/* Result */}
        {result !== null && (
          <Card className="glass-card p-6 border-white/10 bg-gradient-to-br from-blue-500/10 to-purple-500/10">
            <h3 className="text-white/90 mb-3">Price Target</h3>
            <div className="text-3xl text-white mb-2">
              ${result.toFixed(2)}
            </div>
            <p className="text-white/60 text-sm">
              {ticker} • {priceType === 'high' ? 'High' : 'Low'} Price Target
            </p>
          </Card>
        )}

        {/* Recent Calculations */}
        {gannCalculations.length > 0 && (
          <Card className="glass-card p-6 border-white/10">
            <h3 className="text-white/90 mb-4">Recent Calculations</h3>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {gannCalculations.slice(-5).reverse().map((calc, index) => (
                <div
                  key={index}
                  className="p-3 bg-white/5 rounded-lg border border-white/10"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white">{calc.ticker}</span>
                    <span className="text-blue-400">${calc.priceTarget.toFixed(2)}</span>
                  </div>
                  <p className="text-white/60 text-xs">{calc.date}</p>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
