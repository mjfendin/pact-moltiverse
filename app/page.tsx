import { Header } from '@/components/header';
import { PriceCard } from '@/components/price-card';
import { AgentStatusCard } from '@/components/agent-status';
import { TokenInfo } from '@/components/token-info';
import { Holdings } from '@/components/holdings';
import { TopHolders } from '@/components/top-holders';
import { TransactionHistory } from '@/components/transaction-history';
import { DCAConfigPanel } from '@/components/dca-config';
import { QuickActions } from '@/components/quick-actions';

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="mx-auto max-w-7xl px-4 py-6">
        {/* Hero Section */}
        <section id="dashboard" className="mb-8">
          <div className="mb-6">
            <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              PACT by Moltiverse Agent
            </h1>
            <p className="mt-2 text-muted-foreground">
              AI-powered trading agent for PACT token on Monad blockchain
            </p>
          </div>
          
          {/* Price Cards */}
          <PriceCard />
        </section>

        {/* Main Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - 2/3 width */}
          <div className="space-y-6 lg:col-span-2">
            {/* Agent Status & Holdings Row */}
            <div className="grid gap-6 md:grid-cols-2">
              <AgentStatusCard />
              <Holdings />
            </div>
            
            {/* DCA Config */}
            <DCAConfigPanel />
            
            {/* Top Holders */}
            <TopHolders />
          </div>
          
          {/* Right Column - 1/3 width */}
          <div className="space-y-6">
            {/* Token Info */}
            <TokenInfo />
            
            {/* Quick Trade */}
            <QuickActions />
            
            {/* Transaction History */}
            <TransactionHistory />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 border-t border-border py-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div className="text-sm text-muted-foreground">
              <p>PACT Token CA: <code className="font-mono text-xs">0x4fD8520Fe93Db3efa4EDaa88bB5Ee662F6d17777</code></p>
              <p className="mt-1">Powered by Monad blockchain</p>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <a 
                href="https://nad.fun/tokens/0x4fD8520Fe93Db3efa4EDaa88bB5Ee662F6d17777" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                nad.fun
              </a>
              <a 
                href="https://monadvision.com/token/0x4fD8520Fe93Db3efa4EDaa88bB5Ee662F6d17777" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                MonadVision
              </a>
              <a 
                href="https://coinmarketcap.com/id/currencies/monad/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                CoinMarketCap
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
