export interface TokenHolder {
  address: string;
  balance: string;
  percentage: number;
  rank: number;
}

export interface Transaction {
  hash: string;
  type: 'buy' | 'sell' | 'transfer';
  amount: string;
  tokenAmount: string;
  price: string;
  timestamp: number;
  from: string;
  to: string;
  status: 'success' | 'pending' | 'failed';
}

export interface DCAConfig {
  enabled: boolean;
  amount: string;
  frequency: 'hourly' | 'daily' | 'weekly';
  maxSlippage: number;
  adaptiveMode: boolean;
  pauseOnVolatility: boolean;
  pauseOnLowLiquidity: boolean;
  volatilityThreshold: number;
  liquidityThreshold: number;
}

export interface MarketData {
  price: number;
  priceChange24h: number;
  volume24h: number;
  marketCap: number;
  liquidity: number;
  volatility: number;
}

export interface AgentStatus {
  isActive: boolean;
  lastAction: string;
  lastActionTime: number;
  totalTrades: number;
  profitLoss: number;
  dcaPaused: boolean;
  pauseReason: string | null;
}

export interface TokenInfo {
  name: string;
  symbol: string;
  address: string;
  decimals: number;
  totalSupply: string;
  logo: string;
}

export const PACT_TOKEN: TokenInfo = {
  name: 'PACT',
  symbol: 'PACT',
  address: '0x4fD8520Fe93Db3efa4EDaa88bB5Ee662F6d17777',
  decimals: 18,
  totalSupply: '1000000000',
  logo: '/pact-logo.webp',
};

export const MONAD_RPC = 'https://rpc.monad.xyz';
export const NADFUN_API = 'https://api.nadapp.net';
export const MONADVISION_API = 'https://monadvision.com';
