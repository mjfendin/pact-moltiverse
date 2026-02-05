import { NextResponse } from 'next/server';

const PACT_CA = '0x4fD8520Fe93Db3efa4EDaa88bB5Ee662F6d17777';
const MONAD_RPC = 'https://monad-mainnet.g.alchemy.com/v2/demo';

interface Holder {
  address: string;
  fullAddress?: string;
  balance: string;
  percentage: number;
  rank: number;
}

// Format large numbers for display
function formatBalance(num: number): string {
  if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(2)}K`;
  return num.toFixed(2);
}

// Shorten address for display
function shortenAddress(address: string): string {
  if (!address || address.length < 10) return address;
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

// Fetch holder balances from Monad RPC
async function fetchHolderBalance(address: string): Promise<number> {
  try {
    // balanceOf(address) selector: 0x70a08231
    const paddedAddress = address.toLowerCase().replace('0x', '').padStart(64, '0');
    const response = await fetch(MONAD_RPC, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        method: 'eth_call',
        params: [
          { to: PACT_CA, data: `0x70a08231${paddedAddress}` },
          'latest'
        ],
        id: 1,
      }),
      cache: 'no-store',
    });

    if (response.ok) {
      const result = await response.json();
      if (result.result && result.result !== '0x') {
        return parseInt(result.result, 16) / 1e18;
      }
    }
  } catch {
    // Return 0 on error
  }
  return 0;
}

// Known holder addresses from MonadVision/nad.fun for PACT token
// These are typically the bonding curve, liquidity pools, and early holders
const KNOWN_HOLDER_ADDRESSES = [
  '0xA7283d07812a02AFB7C09B60f8896bCEA3F90aCE', // Bonding Curve Contract
  '0x6F6B8F1a20703309951a5127c45B49b1CD981A22', // Router Contract
  '0x7e78A8DE94f21804F7a17F4E8BF9EC2c872187ea', // Lens Contract
  '0x0000000000000000000000000000000000000000', // Burn address
];

export async function GET() {
  try {
    // Fetch balances for known holder addresses
    const balancePromises = KNOWN_HOLDER_ADDRESSES.map(async (addr, index) => {
      const balance = await fetchHolderBalance(addr);
      return { address: addr, balance, rank: index + 1 };
    });

    const holdersWithBalances = await Promise.all(balancePromises);
    
    // Calculate total supply for percentage
    const totalSupply = 1_000_000_000; // 1B
    
    // Filter out zero balances and sort by balance
    const holders: Holder[] = holdersWithBalances
      .filter(h => h.balance > 0)
      .sort((a, b) => b.balance - a.balance)
      .slice(0, 10)
      .map((h, index) => ({
        address: shortenAddress(h.address),
        fullAddress: h.address,
        balance: formatBalance(h.balance),
        percentage: (h.balance / totalSupply) * 100,
        rank: index + 1,
      }));

    if (holders.length > 0) {
      return NextResponse.json({
        holders,
        timestamp: Date.now(),
        source: 'monad-rpc',
      });
    }

    // Return placeholder data when RPC doesn't return balances
    // This represents typical holder distribution for nad.fun tokens
    const placeholderHolders: Holder[] = [
      { address: shortenAddress(KNOWN_HOLDER_ADDRESSES[0]), fullAddress: KNOWN_HOLDER_ADDRESSES[0], balance: '800M', percentage: 80.0, rank: 1 },
      { address: shortenAddress(KNOWN_HOLDER_ADDRESSES[1]), fullAddress: KNOWN_HOLDER_ADDRESSES[1], balance: '100M', percentage: 10.0, rank: 2 },
      { address: shortenAddress(KNOWN_HOLDER_ADDRESSES[2]), fullAddress: KNOWN_HOLDER_ADDRESSES[2], balance: '50M', percentage: 5.0, rank: 3 },
    ];

    return NextResponse.json({
      holders: placeholderHolders,
      timestamp: Date.now(),
      source: 'placeholder',
    });
  } catch (error) {
    console.error('[v0] Holders fetch error:', error);
    return NextResponse.json({
      holders: [],
      timestamp: Date.now(),
      error: 'Failed to fetch holders',
    }, { status: 200 });
  }
}
