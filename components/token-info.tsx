'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { 
  Coins, 
  Copy, 
  Check, 
  ExternalLink,
  Boxes
} from 'lucide-react';
import { PACT_TOKEN } from '@/lib/types';
import Image from 'next/image';

export function TokenInfo() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="flex items-center gap-2 text-base font-semibold">
          <Coins className="h-5 w-5 text-primary" />
          Token Information
        </CardTitle>
        <Badge variant="outline" className="font-mono text-xs">
          Monad
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Token Header */}
        <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-4">
          <Image
            src={PACT_TOKEN.logo || "/placeholder.svg"}
            alt={PACT_TOKEN.name}
            width={48}
            height={48}
            className="rounded-full"
          />
          <div>
            <h3 className="text-lg font-bold text-foreground">{PACT_TOKEN.name}</h3>
            <p className="text-sm text-muted-foreground">${PACT_TOKEN.symbol}</p>
          </div>
        </div>

        {/* Contract Address */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground">Contract Address (CA)</label>
          <div className="flex items-center gap-2">
            <code className="flex-1 rounded-lg bg-muted px-3 py-2 font-mono text-xs text-foreground">
              {PACT_TOKEN.address.slice(0, 10)}...{PACT_TOKEN.address.slice(-8)}
            </code>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-9 w-9 bg-transparent"
                    onClick={() => copyToClipboard(PACT_TOKEN.address, 'token')}
                  >
                    {copied === 'token' ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Copy address</TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-9 w-9 bg-transparent"
                    onClick={() => window.open(`https://monadvision.com/token/${PACT_TOKEN.address}`, '_blank')}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>View on Explorer</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>

        {/* Token Details */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-border p-3">
            <p className="text-xs text-muted-foreground">Total Supply</p>
            <p className="font-mono text-sm font-semibold text-foreground">
              1B
            </p>
          </div>
          <div className="rounded-lg border border-border p-3">
            <p className="text-xs text-muted-foreground">Cir Supply</p>
            <p className="font-mono text-sm font-semibold text-foreground">
              1B
            </p>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-2">
          <Button
            variant="outline"
            size="sm"
            className="w-full gap-2 bg-transparent"
            onClick={() => window.open('https://nad.fun/tokens/0x4fD8520Fe93Db3efa4EDaa88bB5Ee662F6d17777', '_blank')}
          >
            <Boxes className="h-4 w-4" />
            Trade on nad.fun
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="w-full gap-2 bg-transparent"
            onClick={() => window.open('https://monadvision.com/token/0x4fD8520Fe93Db3efa4EDaa88bB5Ee662F6d17777', '_blank')}
          >
            <ExternalLink className="h-4 w-4" />
            View on MonadVision
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
