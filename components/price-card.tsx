'use client';

import { useEffect, useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';
import { fetchPrices } from '@/lib/api';
import Image from 'next/image';

interface PactData {
  price: number;
  priceChange24h: number;
  priceChange4h: number;
  priceChange1h: number;
  priceChange30m: number;
  volume24h: number;
  marketCap: number;
  fdv: number;
  liquidity: number;
  totalSupply: string;
  circulatingSupply: string;
}

export function PriceCard() {
  const [monPrice, setMonPrice] = useState({ price: 0, change24h: 0 });
  const [pactData, setPactData] = useState<PactData>({
    price: 0,
    priceChange24h: 0,
    priceChange4h: 0,
    priceChange1h: 0,
    priceChange30m: 0,
    volume24h: 0,
    marketCap: 0,
    fdv: 0,
    liquidity: 0,
    totalSupply: '1B',
    circulatingSupply: '1B',
  });
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const loadPrices = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchPrices();
      setMonPrice(data.mon);
      setPactData({
        price: data.pact.price || 0,
        priceChange24h: data.pact.priceChange24h || 0,
        priceChange4h: data.pact.priceChange4h || data.pact.priceChange24h || 0,
        priceChange1h: data.pact.priceChange1h || data.pact.priceChange24h || 0,
        priceChange30m: data.pact.priceChange30m || data.pact.priceChange24h || 0,
        volume24h: data.pact.volume24h || 0,
        marketCap: data.pact.marketCap || 0,
        fdv: data.pact.fdv || data.pact.marketCap || 0,
        liquidity: data.pact.liquidity || 0,
        totalSupply: data.pact.totalSupply || '1B',
        circulatingSupply: data.pact.circulatingSupply || '1B',
      });
      setLastUpdate(new Date());
    } catch (error) {
      console.error('[v0] Failed to load prices:', error);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadPrices();
    // Update every 10 seconds for real-time data
    const interval = setInterval(loadPrices, 10000);
    return () => clearInterval(interval);
  }, [loadPrices]);

  const formatPrice = (price: number): string => {
    if (price === 0) return '$0';
    if (price < 0.0001) {
      // Format as subscript notation like $0.0₅3513
      const str = price.toFixed(12);
      const match = str.match(/^0\.(0+)(\d+)/);
      if (match) {
        const zeros = match[1].length;
        const digits = match[2].slice(0, 4);
        // Use Unicode subscript numbers
        const subscripts: Record<string, string> = {
          '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
          '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉'
        };
        const subscriptZeros = String(zeros).split('').map(d => subscripts[d] || d).join('');
        return `$0.0${subscriptZeros}${digits}`;
      }
    }
    if (price < 0.01) return `$${price.toFixed(8)}`;
    if (price < 1) return `$${price.toFixed(4)}`;
    return `$${price.toFixed(2)}`;
  };

  const formatValue = (value: number): string => {
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    if (value >= 1e3) return `$${(value / 1e3).toFixed(2)}K`;
    return `$${value.toFixed(2)}`;
  };

  const PriceChangeCell = ({ label, value }: { label: string; value: number }) => (
    <div className="flex flex-col items-center rounded-lg border border-border bg-muted/30 p-2">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className={`text-sm font-semibold ${value >= 0 ? 'text-green-500' : 'text-red-500'}`}>
        {value >= 0 ? '+' : ''}{value.toFixed(2)}%
      </span>
    </div>
  );

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {/* MON Price Card */}
      <Card className="overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="flex items-center gap-2 text-sm font-medium">
            <Image
              src="https://s2.coinmarketcap.com/static/img/coins/64x64/30495.png"
              alt="MON"
              width={32}
              height={32}
              className="rounded-full"
              unoptimized
            />
            MON Price
          </CardTitle>
          <Badge variant={monPrice.change24h >= 0 ? 'default' : 'destructive'} className="gap-1">
            {monPrice.change24h >= 0 ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {monPrice.change24h >= 0 ? '+' : ''}{monPrice.change24h.toFixed(2)}%
          </Badge>
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-foreground">
              ${loading ? '...' : monPrice.price.toFixed(2)}
            </span>
            <span className="text-sm text-muted-foreground">USD</span>
          </div>
          <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
            Updated: {mounted && lastUpdate ? lastUpdate.toLocaleTimeString() : '...'}
          </p>
        </CardContent>
      </Card>

      {/* PACT Price Card - Matching nad.fun layout */}
      <Card className="overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="flex items-center gap-2 text-sm font-medium">
            <Image
              src="/pact-logo.webp"
              alt="PACT"
              width={32}
              height={32}
              className="rounded-full"
            />
            PACT Price
          </CardTitle>
          <Badge variant={pactData.priceChange24h >= 0 ? 'default' : 'destructive'} className="gap-1">
            {pactData.priceChange24h >= 0 ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            24H: {pactData.priceChange24h >= 0 ? '+' : ''}{pactData.priceChange24h.toFixed(2)}%
          </Badge>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Price USD */}
          <div className="text-center">
            <p className="text-xs text-muted-foreground">PRICE USD</p>
            <p className="text-2xl font-bold text-foreground">
              {loading ? '...' : formatPrice(pactData.price)}
            </p>
          </div>

          {/* Row 1: Liquidity, FDV */}
          <div className="grid grid-cols-3 gap-2 border-t border-border pt-3">
            <div className="text-center">
              <p className="text-xs text-muted-foreground">LIQUIDITY</p>
              <p className="text-sm font-semibold text-foreground">
                {loading ? '...' : formatValue(pactData.liquidity)}
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground">FDV</p>
              <p className="text-sm font-semibold text-foreground">
                {loading ? '...' : formatValue(pactData.fdv)}
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground">MKT CAP</p>
              <p className="text-sm font-semibold text-foreground">
                {loading ? '...' : formatValue(pactData.marketCap)}
              </p>
            </div>
          </div>

          {/* Row 2: Total Supply, Cir Supply */}
          <div className="grid grid-cols-2 gap-2 border-t border-border pt-3">
            <div className="text-center">
              <p className="text-xs text-muted-foreground">TOTAL SUPPLY</p>
              <p className="text-sm font-semibold text-foreground">{pactData.totalSupply}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground">CIR SUPPLY</p>
              <p className="text-sm font-semibold text-foreground">{pactData.circulatingSupply}</p>
            </div>
          </div>

          {/* Price Changes Row */}
          <div className="grid grid-cols-4 gap-2 border-t border-border pt-3">
            <PriceChangeCell label="30M" value={pactData.priceChange30m} />
            <PriceChangeCell label="1H" value={pactData.priceChange1h} />
            <PriceChangeCell label="4H" value={pactData.priceChange4h} />
            <PriceChangeCell label="24H" value={pactData.priceChange24h} />
          </div>

          <p className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
            <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
            Syncing from nad.fun - {mounted && lastUpdate ? lastUpdate.toLocaleTimeString() : '...'}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
