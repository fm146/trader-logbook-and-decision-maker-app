import React, { createContext, useContext, useState, useEffect } from 'react';

interface OHLCData {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

interface SeasonalityData {
  ticker: string;
  transformedData: any[];
  srLevels: number[];
}

interface CyclicityData {
  ticker: string;
  timeData: any[];
}

interface GannCalculation {
  ticker: string;
  date: string;
  priceTarget: number;
  basePrice: number;
  angle: number;
}

interface TradeLog {
  id: string;
  date: string;
  ticker: string;
  action: 'BUY' | 'SELL';
  price: number;
  quantity: number;
  notes?: string;
}

interface TradingContextType {
  ohlcData: Record<string, OHLCData[]>;
  seasonalityData: Record<string, SeasonalityData>;
  cyclicityData: Record<string, CyclicityData>;
  gannCalculations: GannCalculation[];
  tradeLogs: TradeLog[];
  addOHLCData: (ticker: string, data: OHLCData[]) => void;
  addSeasonalityData: (ticker: string, data: SeasonalityData) => void;
  addCyclicityData: (ticker: string, data: CyclicityData) => void;
  addGannCalculation: (calculation: GannCalculation) => void;
  addTradeLog: (log: Omit<TradeLog, 'id'>) => void;
  deleteTradeLog: (id: string) => void;
}

const TradingContext = createContext<TradingContextType | undefined>(undefined);

export function TradingProvider({ children }: { children: React.ReactNode }) {
  const [ohlcData, setOhlcData] = useState<Record<string, OHLCData[]>>({});
  const [seasonalityData, setSeasonalityData] = useState<Record<string, SeasonalityData>>({});
  const [cyclicityData, setCyclicityData] = useState<Record<string, CyclicityData>>({});
  const [gannCalculations, setGannCalculations] = useState<GannCalculation[]>([]);
  const [tradeLogs, setTradeLogs] = useState<TradeLog[]>([]);

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('tradingData');
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setOhlcData(data.ohlcData || {});
        setSeasonalityData(data.seasonalityData || {});
        setCyclicityData(data.cyclicityData || {});
        setGannCalculations(data.gannCalculations || []);
        setTradeLogs(data.tradeLogs || []);
      } catch (e) {
        console.error('Failed to load data from localStorage', e);
      }
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    const data = {
      ohlcData,
      seasonalityData,
      cyclicityData,
      gannCalculations,
      tradeLogs,
    };
    localStorage.setItem('tradingData', JSON.stringify(data));
  }, [ohlcData, seasonalityData, cyclicityData, gannCalculations, tradeLogs]);

  const addOHLCData = (ticker: string, data: OHLCData[]) => {
    setOhlcData(prev => ({ ...prev, [ticker]: data }));
  };

  const addSeasonalityData = (ticker: string, data: SeasonalityData) => {
    setSeasonalityData(prev => ({ ...prev, [ticker]: data }));
  };

  const addCyclicityData = (ticker: string, data: CyclicityData) => {
    setCyclicityData(prev => ({ ...prev, [ticker]: data }));
  };

  const addGannCalculation = (calculation: GannCalculation) => {
    setGannCalculations(prev => [...prev.filter(c => 
      !(c.ticker === calculation.ticker && c.date === calculation.date)
    ), calculation]);
  };

  const addTradeLog = (log: Omit<TradeLog, 'id'>) => {
    const newLog = {
      ...log,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    };
    setTradeLogs(prev => [...prev, newLog]);
  };

  const deleteTradeLog = (id: string) => {
    setTradeLogs(prev => prev.filter(log => log.id !== id));
  };

  return (
    <TradingContext.Provider
      value={{
        ohlcData,
        seasonalityData,
        cyclicityData,
        gannCalculations,
        tradeLogs,
        addOHLCData,
        addSeasonalityData,
        addCyclicityData,
        addGannCalculation,
        addTradeLog,
        deleteTradeLog,
      }}
    >
      {children}
    </TradingContext.Provider>
  );
}

export function useTradingData() {
  const context = useContext(TradingContext);
  if (!context) {
    throw new Error('useTradingData must be used within TradingProvider');
  }
  return context;
}
