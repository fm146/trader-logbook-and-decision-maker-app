import React, { useState } from 'react';
import { Upload, FileText, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { useTradingData } from '../lib/tradingContext';
import { toast } from 'sonner@2.0.3';

export function CSVLoader() {
  const { addOHLCData, addSeasonalityData, addCyclicityData } = useTradingData();
  const [ticker, setTicker] = useState('');

  const parseCSV = (text: string) => {
    const lines = text.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    const data = lines.slice(1).map(line => {
      const values = line.split(',');
      const row: any = {};
      headers.forEach((header, index) => {
        row[header] = values[index]?.trim();
      });
      return row;
    });
    return data;
  };

  const handleOHLCUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !ticker) {
      toast.error('Silakan masukkan ticker code terlebih dahulu');
      return;
    }

    const text = await file.text();
    const data = parseCSV(text);
    
    const ohlcData = data.map(row => ({
      date: row.date || row.Date,
      open: parseFloat(row.open || row.Open),
      high: parseFloat(row.high || row.High),
      low: parseFloat(row.low || row.Low),
      close: parseFloat(row.close || row.Close),
      volume: parseFloat(row.volume || row.Volume),
    }));

    addOHLCData(ticker, ohlcData);
    toast.success(`OHLC data untuk ${ticker} berhasil di-upload`);
  };

  const handleSeasonalityUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !ticker) {
      toast.error('Silakan masukkan ticker code terlebih dahulu');
      return;
    }

    const text = await file.text();
    const data = parseCSV(text);
    
    // Extract SR levels from data
    const srLevels = data
      .filter(row => row.sr_level)
      .map(row => parseFloat(row.sr_level));

    addSeasonalityData(ticker, {
      ticker,
      transformedData: data,
      srLevels: [...new Set(srLevels)],
    });
    toast.success(`Seasonality data untuk ${ticker} berhasil di-upload`);
  };

  const handleCyclicityUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !ticker) {
      toast.error('Silakan masukkan ticker code terlebih dahulu');
      return;
    }

    const text = await file.text();
    const data = parseCSV(text);

    addCyclicityData(ticker, {
      ticker,
      timeData: data,
    });
    toast.success(`Cyclicity data untuk ${ticker} berhasil di-upload`);
  };

  return (
    <div className="min-h-screen p-6 pb-24">
      <div className="max-w-md mx-auto space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-white mb-2">CSV Data Loader</h1>
          <p className="text-white/60">Upload data OHLC, Seasonality, dan Cyclicity</p>
        </div>

        {/* Ticker Input */}
        <Card className="glass-card p-6 border-white/10">
          <Label htmlFor="ticker" className="text-white/90 mb-2 block">
            Ticker Code
          </Label>
          <Input
            id="ticker"
            value={ticker}
            onChange={(e) => setTicker(e.target.value.toUpperCase())}
            placeholder="e.g., AAPL, BBRI"
            className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
          />
        </Card>

        {/* OHLC Upload */}
        <Card className="glass-card p-6 border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h3 className="text-white">OHLC Data</h3>
              <p className="text-white/60 text-sm">Open, High, Low, Close, Volume</p>
            </div>
          </div>
          <Label htmlFor="ohlc" className="cursor-pointer">
            <div className="border-2 border-dashed border-white/20 rounded-xl p-6 hover:border-white/40 transition-colors text-center">
              <Upload className="w-8 h-8 text-white/60 mx-auto mb-2" />
              <p className="text-white/80 text-sm">Upload CSV File</p>
              <p className="text-white/40 text-xs mt-1">Format: date,open,high,low,close,volume</p>
            </div>
            <Input
              id="ohlc"
              type="file"
              accept=".csv"
              onChange={handleOHLCUpload}
              className="hidden"
            />
          </Label>
        </Card>

        {/* Seasonality Upload */}
        <Card className="glass-card p-6 border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
              <FileText className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h3 className="text-white">Seasonality Data</h3>
              <p className="text-white/60 text-sm">Data transformasi + SR levels</p>
            </div>
          </div>
          <Label htmlFor="seasonality" className="cursor-pointer">
            <div className="border-2 border-dashed border-white/20 rounded-xl p-6 hover:border-white/40 transition-colors text-center">
              <Upload className="w-8 h-8 text-white/60 mx-auto mb-2" />
              <p className="text-white/80 text-sm">Upload CSV File</p>
              <p className="text-white/40 text-xs mt-1">Dengan kolom sr_level untuk S&R</p>
            </div>
            <Input
              id="seasonality"
              type="file"
              accept=".csv"
              onChange={handleSeasonalityUpload}
              className="hidden"
            />
          </Label>
        </Card>

        {/* Cyclicity Upload */}
        <Card className="glass-card p-6 border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <h3 className="text-white">Cyclicity Data</h3>
              <p className="text-white/60 text-sm">Waktu dan arah pergerakan</p>
            </div>
          </div>
          <Label htmlFor="cyclicity" className="cursor-pointer">
            <div className="border-2 border-dashed border-white/20 rounded-xl p-6 hover:border-white/40 transition-colors text-center">
              <Upload className="w-8 h-8 text-white/60 mx-auto mb-2" />
              <p className="text-white/80 text-sm">Upload CSV File</p>
              <p className="text-white/40 text-xs mt-1">Format: time, direction</p>
            </div>
            <Input
              id="cyclicity"
              type="file"
              accept=".csv"
              onChange={handleCyclicityUpload}
              className="hidden"
            />
          </Label>
        </Card>
      </div>
    </div>
  );
}
