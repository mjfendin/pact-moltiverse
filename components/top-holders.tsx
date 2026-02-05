'use client';

import { useEffect, useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { Users, Crown, Medal, Award, ExternalLink, RefreshCw } from 'lucide-react';
import { fetchTopHolders } from '@/lib/api';
import { Button } from '@/components/ui/button';

interface Holder {
  address: string;
  fullAddress?: string;
  balance: string;
  percentage: number;
  rank: number;
}

function getRankIcon(rank: number) {
  switch (rank) {
    case 1:
      return <Crown className="h-4 w-4 text-yellow-500" />;
    case 2:
      return <Medal className="h-4 w-4 text-gray-400" />;
    case 3:
      return <Award className="h-4 w-4 text-amber-600" />;
    default:
      return <span className="flex h-4 w-4 items-center justify-center text-xs font-medium text-muted-foreground">{rank}</span>;
  }
}

export function TopHolders() {
  const [holders, setHolders] = useState<Holder[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const loadHolders = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchTopHolders();
      setHolders(data as Holder[]);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('[v0] Failed to load holders:', error);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadHolders();
    // Refresh every 30 seconds for more real-time data
    const interval = setInterval(loadHolders, 30000);
    return () => clearInterval(interval);
  }, [loadHolders]);

  return (
    <Card id="holders">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <Users className="h-5 w-5 text-primary" />
            Top 10 Holders
          </CardTitle>
          <Badge variant="outline" className="font-mono text-xs">
            PACT Token
          </Badge>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={loadHolders}
          disabled={loading}
          className="h-8 w-8"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="mb-2 flex items-center gap-1 text-xs text-muted-foreground">
          <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
          Live from Monad RPC - Updated: {mounted && lastUpdate ? lastUpdate.toLocaleTimeString() : '...'}
        </div>
        <div className="space-y-3">
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="h-8 w-8 rounded-full" />
                <div className="flex-1 space-y-1">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-2 w-full" />
                </div>
              </div>
            ))
          ) : holders.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">
              <Users className="mx-auto h-8 w-8 opacity-50" />
              <p className="mt-2 text-sm">Loading holders data...</p>
              <p className="text-xs">Fetching from Monad blockchain</p>
            </div>
          ) : (
            holders.map((holder) => (
              <div
                key={holder.address + holder.rank}
                className="group flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-muted/50"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                  {getRankIcon(holder.rank)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => window.open(`https://monadvision.com/address/${holder.fullAddress || holder.address}`, '_blank')}
                      className="flex items-center gap-1 font-mono text-sm text-foreground hover:text-primary"
                    >
                      {holder.address}
                      <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100" />
                    </button>
                    <span className="text-sm font-semibold text-foreground">
                      {holder.balance}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <Progress value={Math.min(holder.percentage * 4, 100)} className="h-1.5 flex-1" />
                    <span className="text-xs font-medium text-muted-foreground">
                      {holder.percentage.toFixed(2)}%
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
