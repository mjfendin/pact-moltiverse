'use client';

import { useEffect, useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { History, ArrowUpRight, ArrowDownRight, ArrowRight, ExternalLink, CheckCircle2, RefreshCw } from 'lucide-react';
import { fetchTransactions } from '@/lib/api';

interface Trade {
  hash: string;
  fullHash?: string;
  type: 'buy' | 'sell' | 'transfer';
  amount: string;
  tokenAmount: string;
  price: string;
  timestamp: number;
  from: string;
  to: string;
  status: string;
}

function getTypeIcon(type: Trade['type']) {
  switch (type) {
    case 'buy':
      return <ArrowDownRight className="h-4 w-4 text-green-500" />;
    case 'sell':
      return <ArrowUpRight className="h-4 w-4 text-red-500" />;
    case 'transfer':
      return <ArrowRight className="h-4 w-4 text-blue-500" />;
  }
}

function getTypeBadge(type: Trade['type']) {
  switch (type) {
    case 'buy':
      return <Badge className="bg-green-500/10 text-green-500 border-green-500/20">Buy</Badge>;
    case 'sell':
      return <Badge className="bg-red-500/10 text-red-500 border-red-500/20">Sell</Badge>;
    case 'transfer':
      return <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20">Transfer</Badge>;
  }
}

function formatTime(timestamp: number) {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return new Date(timestamp).toLocaleDateString();
}

export function TransactionHistory() {
  const [transactions, setTransactions] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const loadTransactions = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchTransactions();
      setTransactions(data as Trade[]);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('[v0] Failed to load transactions:', error);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadTransactions();
    // Refresh every 10 seconds for real-time data
    const interval = setInterval(loadTransactions, 10000);
    return () => clearInterval(interval);
  }, [loadTransactions]);

  return (
    <Card id="transactions">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <History className="h-5 w-5 text-primary" />
            Transaction History
          </CardTitle>
          <Badge variant="outline" className="font-mono text-xs">
            Live
          </Badge>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={loadTransactions}
          disabled={loading}
          className="h-8 w-8"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="flex items-center gap-1 px-4 pb-2 text-xs text-muted-foreground">
          <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
          Live Trading Activity - Updated: {mounted && lastUpdate ? lastUpdate.toLocaleTimeString() : '...'}
        </div>
        <ScrollArea className="h-[380px]">
          <div className="space-y-1 p-4 pt-0">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 p-3">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="flex-1 space-y-1">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-48" />
                  </div>
                </div>
              ))
            ) : transactions.length === 0 ? (
              <div className="py-12 text-center text-muted-foreground">
                <History className="mx-auto h-8 w-8 opacity-50" />
                <p className="mt-2 text-sm">Loading transactions...</p>
                <p className="text-xs">Fetching latest trades</p>
              </div>
            ) : (
              transactions.map((tx, index) => (
                <div
                  key={`${tx.hash}-${index}`}
                  className="group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-muted/50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                    {getTypeIcon(tx.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {getTypeBadge(tx.type)}
                        <span className="text-sm font-medium text-foreground">
                          {tx.tokenAmount}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {formatTime(tx.timestamp)}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{tx.amount}</span>
                      <span>•</span>
                      <span>Price: {tx.price}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => window.open(`https://monadvision.com/tx/${tx.fullHash || tx.hash}`, '_blank')}
                      className="mt-1 flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-primary"
                    >
                      {tx.hash}
                      <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100" />
                    </button>
                    <div className="mt-1 flex items-center gap-1 text-xs text-green-500">
                      <CheckCircle2 className="h-3 w-3" />
                      {tx.status}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
