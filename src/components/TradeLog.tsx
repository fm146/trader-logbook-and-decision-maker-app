import React, { useState } from 'react';
import { BookOpen, Plus, Trash2, Send, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useTradingData } from '../lib/tradingContext';
import { toast } from 'sonner@2.0.3';

export function TradeLog() {
  const { tradeLogs, addTradeLog, deleteTradeLog } = useTradingData();
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    ticker: '',
    action: 'BUY' as 'BUY' | 'SELL',
    price: '',
    quantity: '',
    notes: '',
  });

  const handleSubmit = () => {
    if (!formData.ticker || !formData.price || !formData.quantity) {
      toast.error('Harap isi semua field yang required');
      return;
    }

    addTradeLog({
      date: formData.date,
      ticker: formData.ticker.toUpperCase(),
      action: formData.action,
      price: parseFloat(formData.price),
      quantity: parseFloat(formData.quantity),
      notes: formData.notes,
    });

    toast.success('Trade log berhasil ditambahkan');
    setIsOpen(false);
    setFormData({
      date: new Date().toISOString().split('T')[0],
      ticker: '',
      action: 'BUY',
      price: '',
      quantity: '',
      notes: '',
    });
  };

  const handleDelete = (id: string) => {
    deleteTradeLog(id);
    toast.success('Trade log dihapus');
  };

  const syncToGoogleSheets = () => {
    // Placeholder for Google Sheets integration
    toast.info('Fitur sync ke Google Sheets - lihat console untuk format data');
    console.log('Trade Logs untuk Google Sheets:', tradeLogs);
    console.log(`
      Untuk integrasi Google Sheets:
      1. Buat Google Apps Script di Google Sheets
      2. Buat function doPost(e) untuk menerima data
      3. Deploy as Web App
      4. Gunakan fetch() untuk POST data ke Web App URL
      
      Contoh data yang dikirim:
      ${JSON.stringify(tradeLogs, null, 2)}
    `);
  };

  const totalPnL = tradeLogs.reduce((acc, log) => {
    const amount = log.price * log.quantity;
    return acc + (log.action === 'BUY' ? -amount : amount);
  }, 0);

  return (
    <div className="min-h-screen p-6 pb-24">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-white mb-2">Trade Log</h1>
            <p className="text-white/60">Catat semua trading activity</p>
          </div>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-500 hover:bg-blue-600 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Add Trade
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-dialog bg-zinc-900 border-white/10 text-white max-w-md">
              <DialogHeader>
                <DialogTitle className="text-white">Add New Trade</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <Label htmlFor="log-date" className="text-white/90 mb-2 block">
                    Date
                  </Label>
                  <Input
                    id="log-date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>

                <div>
                  <Label htmlFor="log-ticker" className="text-white/90 mb-2 block">
                    Ticker
                  </Label>
                  <Input
                    id="log-ticker"
                    value={formData.ticker}
                    onChange={(e) => setFormData({ ...formData, ticker: e.target.value.toUpperCase() })}
                    placeholder="e.g., AAPL"
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
                  />
                </div>

                <div>
                  <Label className="text-white/90 mb-2 block">Action</Label>
                  <Select 
                    value={formData.action} 
                    onValueChange={(value: 'BUY' | 'SELL') => setFormData({ ...formData, action: value })}
                  >
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-zinc-900 border-white/10">
                      <SelectItem value="BUY" className="text-white hover:bg-white/10 focus:bg-white/10">
                        BUY
                      </SelectItem>
                      <SelectItem value="SELL" className="text-white hover:bg-white/10 focus:bg-white/10">
                        SELL
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="log-price" className="text-white/90 mb-2 block">
                      Price
                    </Label>
                    <Input
                      id="log-price"
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      placeholder="0.00"
                      step="0.01"
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
                    />
                  </div>
                  <div>
                    <Label htmlFor="log-quantity" className="text-white/90 mb-2 block">
                      Quantity
                    </Label>
                    <Input
                      id="log-quantity"
                      type="number"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      placeholder="0"
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="log-notes" className="text-white/90 mb-2 block">
                    Notes (Optional)
                  </Label>
                  <Textarea
                    id="log-notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Trading notes..."
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
                    rows={3}
                  />
                </div>

                <Button onClick={handleSubmit} className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                  Save Trade
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="glass-card p-4 border-white/10">
            <p className="text-white/60 text-sm mb-1">Total Trades</p>
            <p className="text-white text-2xl">{tradeLogs.length}</p>
          </Card>
          <Card className="glass-card p-4 border-white/10">
            <p className="text-white/60 text-sm mb-1">Total P&L</p>
            <p className={`text-2xl ${totalPnL >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              ${Math.abs(totalPnL).toFixed(2)}
            </p>
          </Card>
          <Card className="glass-card p-4 border-white/10">
            <Button
              onClick={syncToGoogleSheets}
              className="w-full bg-green-600 hover:bg-green-700 text-white"
            >
              <Send className="w-4 h-4 mr-2" />
              Sync to Sheets
            </Button>
          </Card>
        </div>

        {/* Trade Logs List */}
        <Card className="glass-card p-6 border-white/10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-blue-400" />
            </div>
            <h3 className="text-white">All Trades</h3>
          </div>

          {tradeLogs.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 text-white/40 mx-auto mb-4" />
              <p className="text-white/60">Belum ada trade log</p>
              <p className="text-white/40 text-sm mt-2">Klik "Add Trade" untuk mulai mencatat</p>
            </div>
          ) : (
            <div className="space-y-3">
              {tradeLogs.slice().reverse().map((log) => (
                <div
                  key={log.id}
                  className="flex items-start justify-between p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-white">{log.ticker}</span>
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          log.action === 'BUY'
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                            : 'bg-red-500/20 text-red-400 border border-red-500/30'
                        }`}
                      >
                        {log.action}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-white/60 mb-1">
                      <span>Price: ${log.price.toFixed(2)}</span>
                      <span>Qty: {log.quantity}</span>
                      <span>Total: ${(log.price * log.quantity).toFixed(2)}</span>
                    </div>
                    <p className="text-white/40 text-xs">{log.date}</p>
                    {log.notes && (
                      <p className="text-white/60 text-sm mt-2">{log.notes}</p>
                    )}
                  </div>
                  <Button
                    onClick={() => handleDelete(log.id)}
                    variant="ghost"
                    size="sm"
                    className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Google Sheets Integration Info */}
        <Card className="glass-card p-6 border-white/10 bg-gradient-to-br from-green-500/10 to-blue-500/10">
          <div className="flex items-start gap-3">
            <ExternalLink className="w-5 h-5 text-green-400 mt-0.5" />
            <div>
              <h3 className="text-white mb-2">Google Sheets Integration</h3>
              <p className="text-white/70 text-sm mb-3">
                Untuk menghubungkan dengan Google Sheets, buat Google Apps Script dengan function doPost(e) yang menerima data trade logs.
              </p>
              <p className="text-white/60 text-xs">
                Klik "Sync to Sheets" untuk melihat format data di console browser.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
