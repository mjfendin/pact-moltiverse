'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Wallet2, TrendingUp, Coins } from 'lucide-react';
import Image from 'next/image';

export function Holdings() {
  // Simulated holdings data
  const holdings = {
    pact: {
      balance: '125,000',
      value: 6562.5,
      change: 12.5,
    },
    mon: {
      balance: '2,450',
      value: 6982.5,
      change: 5.32,
    },
    total: 13545,
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="flex items-center gap-2 text-base font-semibold">
          <Wallet2 className="h-5 w-5 text-primary" />
          Agent Holdings
        </CardTitle>
        <Badge variant="outline" className="font-mono text-xs">
          Live
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Total Value */}
        <div className="rounded-lg bg-gradient-to-r from-primary/10 to-primary/5 p-4">
          <p className="text-xs text-muted-foreground">Total Portfolio Value</p>
          <p className="text-3xl font-bold text-foreground">
            ${holdings.total.toLocaleString()}
          </p>
          <div className="mt-1 flex items-center gap-1 text-sm text-green-500">
            <TrendingUp className="h-4 w-4" />
            +8.91% (24h)
          </div>
        </div>

        {/* PACT Holdings */}
        <div className="flex items-center gap-3 rounded-lg border border-border p-3">
          <Image
            src="/pact-logo.webp"
            alt="PACT"
            width={40}
            height={40}
            className="rounded-full"
          />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-foreground">PACT</span>
              <span className="font-mono text-sm font-semibold text-foreground">
                {holdings.pact.balance}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">${holdings.pact.value.toLocaleString()}</span>
              <span className="text-green-500">+{holdings.pact.change}%</span>
            </div>
          </div>
        </div>

        {/* MON Holdings */}
        <div className="flex items-center gap-3 rounded-lg border border-border p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <Coins className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-foreground">MON</span>
              <span className="font-mono text-sm font-semibold text-foreground">
                {holdings.mon.balance}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">${holdings.mon.value.toLocaleString()}</span>
              <span className="text-green-500">+{holdings.mon.change}%</span>
            </div>
          </div>
        </div>

        {/* Allocation */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Allocation</span>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-primary" />
                PACT 48%
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-blue-500" />
                MON 52%
              </span>
            </div>
          </div>
          <div className="flex h-2 overflow-hidden rounded-full bg-muted">
            <div className="bg-primary" style={{ width: '48%' }} />
            <div className="bg-blue-500" style={{ width: '52%' }} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
