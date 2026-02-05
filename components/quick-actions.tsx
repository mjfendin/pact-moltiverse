'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Repeat,
  Loader2,
  Wallet
} from 'lucide-react';

export function QuickActions() {
  const [buyAmount, setBuyAmount] = useState('');
  const [sellAmount, setSellAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleBuy = () => {
    setLoading(true);
    // Simulate transaction
    setTimeout(() => setLoading(false), 2000);
  };

  const handleSell = () => {
    setLoading(true);
    // Simulate transaction
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base font-semibold">
          <Repeat className="h-5 w-5 text-primary" />
          Quick Trade
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="buy" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="buy" className="gap-2">
              <ArrowDownRight className="h-4 w-4" />
              Buy
            </TabsTrigger>
            <TabsTrigger value="sell" className="gap-2">
              <ArrowUpRight className="h-4 w-4" />
              Sell
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="buy" className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="buyAmount">Amount (MON)</Label>
              <Input
                id="buyAmount"
                type="number"
                placeholder="0.00"
                value={buyAmount}
                onChange={(e) => setBuyAmount(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              {['25', '50', '100', '250'].map((amount) => (
                <Button
                  key={amount}
                  variant="outline"
                  size="sm"
                  className="flex-1 bg-transparent"
                  onClick={() => setBuyAmount(amount)}
                >
                  {amount}
                </Button>
              ))}
            </div>
            <div className="rounded-lg bg-muted/50 p-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">You will receive</span>
                <span className="font-mono font-semibold text-foreground">
                  ~{buyAmount ? (Number(buyAmount) * 20).toLocaleString() : '0'} PACT
                </span>
              </div>
            </div>
            <Button 
              className="w-full gap-2" 
              disabled={!buyAmount || loading}
              onClick={handleBuy}
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Wallet className="h-4 w-4" />
              )}
              {loading ? 'Processing...' : 'Buy PACT'}
            </Button>
          </TabsContent>
          
          <TabsContent value="sell" className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="sellAmount">Amount (PACT)</Label>
              <Input
                id="sellAmount"
                type="number"
                placeholder="0.00"
                value={sellAmount}
                onChange={(e) => setSellAmount(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              {['25%', '50%', '75%', '100%'].map((percent) => (
                <Button
                  key={percent}
                  variant="outline"
                  size="sm"
                  className="flex-1 bg-transparent"
                  onClick={() => setSellAmount(percent === '100%' ? '10000' : String(Number(percent.replace('%', '')) * 100))}
                >
                  {percent}
                </Button>
              ))}
            </div>
            <div className="rounded-lg bg-muted/50 p-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">You will receive</span>
                <span className="font-mono font-semibold text-foreground">
                  ~{sellAmount ? (Number(sellAmount) / 20).toLocaleString() : '0'} MON
                </span>
              </div>
            </div>
            <Button 
              className="w-full gap-2" 
              variant="destructive"
              disabled={!sellAmount || loading}
              onClick={handleSell}
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Wallet className="h-4 w-4" />
              )}
              {loading ? 'Processing...' : 'Sell PACT'}
            </Button>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
