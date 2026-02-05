import type { TokenHolder, Transaction, MarketData, AgentStatus, DCAConfig } from './types';

// Fetch real data from API routes

export async function fetchTopHolders(): Promise<TokenHolder[]> {
  try {
    const response = await fetch('/api/holders');
    const data = await response.json();
    return data.holders || [];
  } catch (error) {
    console.error('[v0] Failed to fetch holders:', error);
    return [];
  }
}

export async function fetchTransactions(): Promise<Transaction[]> {
  try {
    const response = await fetch('/api/trades');
    const data = await response.json();
    return data.trades || [];
  } catch (error) {
    console.error('[v0] Failed to fetch transactions:', error);
    return [];
  }
}

export async function fetchPrices(): Promise<{
  mon: { price: number; change24h: number };
  pact: MarketData;
}> {
  try {
    const response = await fetch('/api/prices');
    const data = await response.json();
    return {
      mon: data.mon || { price: 0, change24h: 0 },
      pact: data.pact || {
        price: 0,
        priceChange24h: 0,
        volume24h: 0,
        marketCap: 0,
        liquidity: 0,
        volatility: 0,
      },
    };
  } catch (error) {
    console.error('[v0] Failed to fetch prices:', error);
    return {
      mon: { price: 0, change24h: 0 },
      pact: {
        price: 0,
        priceChange24h: 0,
        volume24h: 0,
        marketCap: 0,
        liquidity: 0,
        volatility: 0,
      },
    };
  }
}

export async function fetchMarketData(): Promise<MarketData> {
  const data = await fetchPrices();
  return data.pact;
}

export async function fetchMonPrice(): Promise<{ price: number; change24h: number }> {
  const data = await fetchPrices();
  return data.mon;
}

export async function fetchAgentStatus(): Promise<AgentStatus> {
  const status: AgentStatus = {
    isActive: true,
    lastAction: 'DCA Buy executed',
    lastActionTime: Date.now() - 120000,
    totalTrades: 47,
    profitLoss: 12.5,
    dcaPaused: false,
    pauseReason: null,
  };
  
  return new Promise((resolve) => {
    setTimeout(() => resolve(status), 300);
  });
}

export async function checkVolatility(threshold = 25): Promise<{ isExtreme: boolean; value: number }> {
  try {
    const data = await fetchPrices();
    // Use price change as volatility indicator
    const volatility = Math.abs(data.pact.priceChange24h);
    return {
      isExtreme: volatility > threshold,
      value: volatility,
    };
  } catch {
    return { isExtreme: false, value: 0 };
  }
}

export async function checkLiquidity(threshold = 1000000): Promise<{ isLow: boolean; value: number }> {
  try {
    const data = await fetchPrices();
    const liquidity = data.pact.liquidity || 0;
    return {
      isLow: liquidity < threshold,
      value: liquidity,
    };
  } catch {
    return { isLow: false, value: 0 };
  }
}

export async function executeDCA(config: DCAConfig): Promise<{ success: boolean; txHash?: string; error?: string }> {
  // Simulate DCA execution
  return new Promise((resolve) => {
    setTimeout(() => resolve({
      success: true,
      txHash: '0x' + Math.random().toString(16).slice(2, 10) + '...' + Math.random().toString(16).slice(2, 6),
    }), 1000);
  });
}

export async function pauseDCA(reason: string): Promise<boolean> {
  console.log('[v0] DCA paused:', reason);
  return true;
}

export async function resumeDCA(): Promise<boolean> {
  console.log('[v0] DCA resumed');
  return true;
}
