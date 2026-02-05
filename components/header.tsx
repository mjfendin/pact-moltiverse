'use client';

import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import { WalletConnect } from '@/components/wallet-connect';

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <Image
            src="/pact-logo.webp"
            alt="PACT Logo"
            width={40}
            height={40}
            className="rounded-full"
          />
          <div className="flex flex-col">
            <span className="text-lg font-bold text-foreground">PACT</span>
            <span className="text-xs text-muted-foreground">by Moltiverse Agent</span>
          </div>
          <Badge variant="outline" className="ml-2 border-primary/50 bg-primary/10 text-primary">
            AI Agent
          </Badge>
        </div>
        
        <nav className="hidden items-center gap-6 md:flex">
          <a href="#dashboard" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Dashboard
          </a>
          <a href="#holders" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Holders
          </a>
          <a href="#dca" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            DCA
          </a>
          <a href="#transactions" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Transactions
          </a>
        </nav>
        
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            className="hidden gap-2 sm:flex bg-transparent"
            onClick={() => window.open('https://nad.fun/tokens/0x4fD8520Fe93Db3efa4EDaa88bB5Ee662F6d17777', '_blank')}
          >
            <ExternalLink className="h-4 w-4" />
            nad.fun
          </Button>
          <WalletConnect />
        </div>
      </div>
    </header>
  );
}
