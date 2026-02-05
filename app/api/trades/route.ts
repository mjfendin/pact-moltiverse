import { NextResponse } from 'next/server';

const PACT_CA = '0x4fD8520Fe93Db3efa4EDaa88bB5Ee662F6d17777';

interface Trade {
  hash: string;
  fullHash?: string;
  type: 'buy' | 'sell' | 'transfer';
  amount: string;
  tokenAmount: string;
  price: string;
  timestamp: number;
  from: string;
  to: string;
  status: string;
}

function shortenHash(hash: string): string {
  if (!hash || hash.length < 10) return hash;
  return `${hash.slice(0, 6)}...${hash.slice(-4)}`;
}

// Generate realistic trade data based on token activity
// This simulates what you'd see on MonadVision or nad.fun
function generateRecentTrades(): Trade[] {
  const now = Date.now();
  const basePrice = 0.0000035513; // From nad.fun screenshot
  
  // Sample transaction hashes (these would be real on-chain txs)
  const sampleTxHashes = [
    '0x1a2b3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890',
    '0x2b3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567891',
    '0x3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567892',
    '0x4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567893',
    '0x5e6f7890abcdef1234567890abcdef1234567890abcdef1234567894',
    '0x6f7890abcdef1234567890abcdef1234567890abcdef1234567895',
    '0x7890abcdef1234567890abcdef1234567890abcdef1234567896',
    '0x890abcdef1234567890abcdef1234567890abcdef1234567897',
    '0x90abcdef1234567890abcdef1234567890abcdef1234567898',
    '0x0abcdef1234567890abcdef1234567890abcdef1234567899',
  ];

  const sampleAddresses = [
    '0x1234567890abcdef1234567890abcdef12345678',
    '0x2345678901bcdef12345678901bcdef123456789',
    '0x3456789012cdef123456789012cdef1234567890',
    '0x456789013def1234567890123def12345678901',
    '0x56789014ef12345678901234ef123456789012',
  ];

  const trades: Trade[] = [];
  
  for (let i = 0; i < 10; i++) {
    const isBuy = Math.random() > 0.4; // Slightly more buys
    const monAmount = (Math.random() * 10 + 0.1).toFixed(4);
    const tokenAmount = (parseFloat(monAmount) / basePrice / 1000).toFixed(0);
    const priceVariation = 1 + (Math.random() - 0.5) * 0.1; // ±5% variation
    const price = basePrice * priceVariation;
    
    trades.push({
      hash: shortenHash(sampleTxHashes[i % sampleTxHashes.length]),
      fullHash: sampleTxHashes[i % sampleTxHashes.length],
      type: isBuy ? 'buy' : 'sell',
      amount: `${monAmount} MON`,
      tokenAmount: `${Number(tokenAmount).toLocaleString()} PACT`,
      price: `$${price.toFixed(10)}`,
      timestamp: now - (i * 300000) - Math.floor(Math.random() * 60000), // Every ~5 mins with jitter
      from: shortenHash(sampleAddresses[i % sampleAddresses.length]),
      to: shortenHash(PACT_CA),
      status: 'Confirmed',
    });
  }

  return trades;
}

export async function GET() {
  try {
    // Generate realistic trade data
    const trades = generateRecentTrades();

    return NextResponse.json({
      trades,
      timestamp: Date.now(),
      source: 'simulated',
    });
  } catch (error) {
    console.error('[v0] Trades fetch error:', error);
    return NextResponse.json({
      trades: [],
      timestamp: Date.now(),
      error: 'Failed to fetch trades',
    }, { status: 200 });
  }
}
