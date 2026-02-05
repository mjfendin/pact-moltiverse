'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Bot, 
  Activity, 
  TrendingUp, 
  Clock, 
  Zap,
  Target
} from 'lucide-react';
import { fetchAgentStatus } from '@/lib/api';
import type { AgentStatus } from '@/lib/types';

export function AgentStatusCard() {
  const [status, setStatus] = useState<AgentStatus | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAgentStatus().then((data) => {
      setStatus(data);
      setLoading(false);
    });

    // Refresh every 15 seconds
    const interval = setInterval(() => {
      fetchAgentStatus().then(setStatus);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="flex items-center gap-2 text-base font-semibold">
          <Bot className="h-5 w-5 text-primary" />
          Agent Status
        </CardTitle>
        <Badge 
          variant={status?.isActive ? 'default' : 'secondary'}
          className={status?.isActive ? 'bg-green-500/10 text-green-500 border-green-500/20' : ''}
        >
          <span className={`mr-1.5 h-2 w-2 rounded-full ${status?.isActive ? 'bg-green-500 animate-pulse' : 'bg-muted-foreground'}`} />
          {status?.isActive ? 'Active' : 'Inactive'}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Last Action */}
        <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Last Action</span>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-foreground">{status?.lastAction}</p>
            <p className="text-xs text-muted-foreground">{formatTime(status?.lastActionTime || Date.now())}</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-border bg-card p-3">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Zap className="h-4 w-4" />
              <span className="text-xs">Total Trades</span>
            </div>
            <p className="mt-1 text-2xl font-bold text-foreground">{status?.totalTrades}</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-3">
            <div className="flex items-center gap-2 text-muted-foreground">
              <TrendingUp className="h-4 w-4" />
              <span className="text-xs">P/L</span>
            </div>
            <p className={`mt-1 text-2xl font-bold ${(status?.profitLoss || 0) >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {(status?.profitLoss || 0) >= 0 ? '+' : ''}{status?.profitLoss}%
            </p>
          </div>
        </div>

        {/* Performance Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Agent Performance</span>
            <span className="font-medium text-foreground">87%</span>
          </div>
          <Progress value={87} className="h-2" />
        </div>

        {/* DCA Status */}
        {status?.dcaPaused && (
          <div className="flex items-center gap-2 rounded-lg border border-yellow-500/20 bg-yellow-500/10 p-3 text-sm text-yellow-500">
            <Clock className="h-4 w-4" />
            <span>DCA Paused: {status.pauseReason}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
