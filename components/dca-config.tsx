'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { 
  Settings2, 
  Zap, 
  Shield, 
  Activity, 
  Droplets, 
  PlayCircle, 
  PauseCircle,
  AlertTriangle,
  CheckCircle2,
  Brain
} from 'lucide-react';
import type { DCAConfig } from '@/lib/types';
import { checkVolatility, checkLiquidity } from '@/lib/api';

const defaultConfig: DCAConfig = {
  enabled: false,
  amount: '100',
  frequency: 'daily',
  maxSlippage: 1,
  adaptiveMode: true,
  pauseOnVolatility: true,
  pauseOnLowLiquidity: true,
  volatilityThreshold: 25,
  liquidityThreshold: 1000000,
};

export function DCAConfigPanel() {
  const [config, setConfig] = useState<DCAConfig>(defaultConfig);
  const [marketStatus, setMarketStatus] = useState({
    volatility: { isExtreme: false, value: 0 },
    liquidity: { isLow: false, value: 0 },
  });
  const [dcaStatus, setDcaStatus] = useState<'running' | 'paused' | 'stopped'>('stopped');
  const [pauseReason, setPauseReason] = useState<string | null>(null);

  // Check market conditions periodically
  useEffect(() => {
    const checkMarket = async () => {
      const [volatility, liquidity] = await Promise.all([
        checkVolatility(),
        checkLiquidity(),
      ]);
      setMarketStatus({ volatility, liquidity });

      // Auto-pause logic
      if (config.enabled && config.adaptiveMode) {
        if (config.pauseOnVolatility && volatility.isExtreme) {
          setDcaStatus('paused');
          setPauseReason('Extreme volatility detected');
        } else if (config.pauseOnLowLiquidity && liquidity.isLow) {
          setDcaStatus('paused');
          setPauseReason('Low liquidity detected');
        } else if (dcaStatus === 'paused') {
          // Auto-resume
          setDcaStatus('running');
          setPauseReason(null);
        }
      }
    };

    checkMarket();
    const interval = setInterval(checkMarket, 10000);
    return () => clearInterval(interval);
  }, [config.enabled, config.adaptiveMode, config.pauseOnVolatility, config.pauseOnLowLiquidity, dcaStatus]);

  const toggleDCA = () => {
    if (config.enabled) {
      setConfig({ ...config, enabled: false });
      setDcaStatus('stopped');
      setPauseReason(null);
    } else {
      setConfig({ ...config, enabled: true });
      setDcaStatus('running');
    }
  };

  return (
    <Card id="dca" className="overflow-hidden">
      <CardHeader className="border-b border-border bg-muted/30">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
              <Brain className="h-5 w-5 text-primary" />
              Adaptive DCA
              <Badge variant="outline" className="ml-2 border-primary/50 bg-primary/10 text-xs text-primary">
                DCA Safety Mode
              </Badge>
            </CardTitle>
            <CardDescription className="mt-1">
              Smart DCA that adapts to market conditions
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            {dcaStatus === 'running' && (
              <Badge className="gap-1 bg-green-500/10 text-green-500 border-green-500/20">
                <CheckCircle2 className="h-3 w-3" />
                Running
              </Badge>
            )}
            {dcaStatus === 'paused' && (
              <Badge className="gap-1 bg-yellow-500/10 text-yellow-500 border-yellow-500/20">
                <AlertTriangle className="h-3 w-3" />
                Paused
              </Badge>
            )}
            {dcaStatus === 'stopped' && (
              <Badge variant="secondary" className="gap-1">
                Stopped
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6 p-6">
        {/* Pause Reason Alert */}
        {pauseReason && (
          <div className="flex items-center gap-2 rounded-lg border border-yellow-500/20 bg-yellow-500/10 p-3 text-sm text-yellow-500">
            <AlertTriangle className="h-4 w-4 flex-shrink-0" />
            <span>{pauseReason} - DCA will auto-resume when conditions improve</span>
          </div>
        )}

        {/* Market Status */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-3">
            <div className="flex items-center gap-2">
              <Activity className={`h-4 w-4 ${marketStatus.volatility.isExtreme ? 'text-red-500' : 'text-green-500'}`} />
              <span className="text-sm font-medium">Volatility</span>
            </div>
            <Badge variant={marketStatus.volatility.isExtreme ? 'destructive' : 'secondary'}>
              {marketStatus.volatility.value.toFixed(1)}%
            </Badge>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-3">
            <div className="flex items-center gap-2">
              <Droplets className={`h-4 w-4 ${marketStatus.liquidity.isLow ? 'text-red-500' : 'text-green-500'}`} />
              <span className="text-sm font-medium">Liquidity</span>
            </div>
            <Badge variant={marketStatus.liquidity.isLow ? 'destructive' : 'secondary'}>
              ${(marketStatus.liquidity.value / 1000000).toFixed(2)}M
            </Badge>
          </div>
        </div>

        <Separator />

        {/* DCA Settings */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="amount">Amount per DCA (MON)</Label>
            <Input
              id="amount"
              type="number"
              value={config.amount}
              onChange={(e) => setConfig({ ...config, amount: e.target.value })}
              placeholder="100"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="frequency">Frequency</Label>
            <Select
              value={config.frequency}
              onValueChange={(value: 'hourly' | 'daily' | 'weekly') => setConfig({ ...config, frequency: value })}
            >
              <SelectTrigger id="frequency">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hourly">Hourly</SelectItem>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>Max Slippage</Label>
            <span className="text-sm font-medium text-muted-foreground">{config.maxSlippage}%</span>
          </div>
          <Slider
            value={[config.maxSlippage]}
            onValueChange={([value]) => setConfig({ ...config, maxSlippage: value })}
            min={0.1}
            max={5}
            step={0.1}
          />
        </div>

        <Separator />

        {/* Adaptive Mode Settings */}
        <div className="space-y-4">
          <h4 className="flex items-center gap-2 text-sm font-semibold">
            <Shield className="h-4 w-4 text-primary" />
            Protection Settings
          </h4>
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="adaptive">Adaptive Mode</Label>
              <p className="text-xs text-muted-foreground">Enable smart market monitoring</p>
            </div>
            <Switch
              id="adaptive"
              checked={config.adaptiveMode}
              onCheckedChange={(checked) => setConfig({ ...config, adaptiveMode: checked })}
            />
          </div>

          {config.adaptiveMode && (
            <>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="volatility">Pause on High Volatility</Label>
                  <p className="text-xs text-muted-foreground">Auto-pause when volatility exceeds threshold</p>
                </div>
                <Switch
                  id="volatility"
                  checked={config.pauseOnVolatility}
                  onCheckedChange={(checked) => setConfig({ ...config, pauseOnVolatility: checked })}
                />
              </div>

              {config.pauseOnVolatility && (
                <div className="space-y-2 pl-4 border-l-2 border-primary/20">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs">Volatility Threshold</Label>
                    <span className="text-xs font-medium text-muted-foreground">{config.volatilityThreshold}%</span>
                  </div>
                  <Slider
                    value={[config.volatilityThreshold]}
                    onValueChange={([value]) => setConfig({ ...config, volatilityThreshold: value })}
                    min={10}
                    max={50}
                    step={1}
                  />
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="liquidity">Pause on Low Liquidity</Label>
                  <p className="text-xs text-muted-foreground">Auto-pause when liquidity drops below threshold</p>
                </div>
                <Switch
                  id="liquidity"
                  checked={config.pauseOnLowLiquidity}
                  onCheckedChange={(checked) => setConfig({ ...config, pauseOnLowLiquidity: checked })}
                />
              </div>

              {config.pauseOnLowLiquidity && (
                <div className="space-y-2 pl-4 border-l-2 border-primary/20">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs">Liquidity Threshold</Label>
                    <span className="text-xs font-medium text-muted-foreground">
                      ${(config.liquidityThreshold / 1000000).toFixed(1)}M
                    </span>
                  </div>
                  <Slider
                    value={[config.liquidityThreshold]}
                    onValueChange={([value]) => setConfig({ ...config, liquidityThreshold: value })}
                    min={100000}
                    max={5000000}
                    step={100000}
                  />
                </div>
              )}
            </>
          )}
        </div>

        <Separator />

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            className="flex-1 gap-2"
            variant={config.enabled ? 'destructive' : 'default'}
            onClick={toggleDCA}
          >
            {config.enabled ? (
              <>
                <PauseCircle className="h-4 w-4" />
                Stop DCA
              </>
            ) : (
              <>
                <PlayCircle className="h-4 w-4" />
                Start DCA
              </>
            )}
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Settings2 className="h-4 w-4" />
            Advanced
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
