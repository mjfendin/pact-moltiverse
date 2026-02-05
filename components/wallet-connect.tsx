'use client';

import { useState, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Wallet, Copy, ExternalLink, LogOut, Check } from 'lucide-react';

// Wallet logos as inline SVGs for reliability
const WalletLogos = {
  metamask: (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24.0891 3.17188L15.3516 9.58763L16.9329 5.80908L24.0891 3.17188Z" fill="#E2761B" stroke="#E2761B" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3.90234 3.17188L12.5671 9.64704L11.0671 5.80908L3.90234 3.17188Z" fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M20.8496 18.6367L18.5996 22.1973L23.5996 23.5731L25.0329 18.7125L20.8496 18.6367Z" fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M2.97656 18.7125L4.39989 23.5731L9.39989 22.1973L7.14989 18.6367L2.97656 18.7125Z" fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9.13281 12.2539L7.75781 14.3297L12.7078 14.5581L12.5245 9.24316L9.13281 12.2539Z" fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M18.8594 12.2539L15.4177 9.18457L15.3008 14.5581L20.2341 14.3297L18.8594 12.2539Z" fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9.39844 22.1973L12.3984 20.7372L9.79844 18.7539L9.39844 22.1973Z" fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15.5938 20.7372L18.6021 22.1973L18.1938 18.7539L15.5938 20.7372Z" fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M18.6021 22.1966L15.5938 20.7365L15.8354 22.6613L15.8104 23.5137L18.6021 22.1966Z" fill="#D7C1B3" stroke="#D7C1B3" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9.39844 22.1966L12.1901 23.5137L12.1734 22.6613L12.3984 20.7365L9.39844 22.1966Z" fill="#D7C1B3" stroke="#D7C1B3" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12.2409 17.4521L9.72461 16.7105L11.4913 15.8887L12.2409 17.4521Z" fill="#233447" stroke="#233447" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15.75 17.4521L16.4996 15.8887L18.275 16.7105L15.75 17.4521Z" fill="#233447" stroke="#233447" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9.39948 22.1973L9.81615 18.6367L7.14948 18.7125L9.39948 22.1973Z" fill="#CD6116" stroke="#CD6116" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M18.1836 18.6367L18.6003 22.1973L20.8503 18.7125L18.1836 18.6367Z" fill="#CD6116" stroke="#CD6116" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M20.2341 14.3301L15.3008 14.5585L15.7591 17.4535L16.5091 15.8901L18.2841 16.7118L20.2341 14.3301Z" fill="#CD6116" stroke="#CD6116" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9.72513 16.7118L11.5001 15.8901L12.2418 17.4535L12.7085 14.5585L7.75781 14.3301L9.72513 16.7118Z" fill="#CD6116" stroke="#CD6116" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7.75781 14.3301L9.79948 18.7551L9.72448 16.7118L7.75781 14.3301Z" fill="#E4751F" stroke="#E4751F" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M18.2849 16.7118L18.1932 18.7551L20.2349 14.3301L18.2849 16.7118Z" fill="#E4751F" stroke="#E4751F" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12.7073 14.5586L12.2406 17.4536L12.824 20.3903L12.9573 16.1486L12.7073 14.5586Z" fill="#E4751F" stroke="#E4751F" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15.3008 14.5586L15.0591 16.1403L15.1674 20.3903L15.7591 17.4536L15.3008 14.5586Z" fill="#E4751F" stroke="#E4751F" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15.7589 17.4531L15.1672 20.3898L15.5922 20.7365L18.1922 18.7531L18.2839 16.7109L15.7589 17.4531Z" fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9.72461 16.7109L9.79961 18.7531L12.3996 20.7365L12.8246 20.3898L12.2413 17.4531L9.72461 16.7109Z" fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15.8086 23.5137L15.8336 22.6613L15.6086 22.4688H12.382L12.1737 22.6613L12.1904 23.5137L9.39844 22.1966L10.382 22.9988L12.3487 24.3503H15.6337L17.6087 22.9988L18.6004 22.1966L15.8086 23.5137Z" fill="#C0AD9E" stroke="#C0AD9E" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15.5922 20.7363L15.1672 20.3896H12.8255L12.4005 20.7363L12.1755 22.6612L12.3838 22.4687H15.6088L15.8338 22.6612L15.5922 20.7363Z" fill="#161616" stroke="#161616" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M24.4661 10.0088L25.2328 6.49714L24.0911 3.17188L15.5938 9.36214L18.8604 12.2538L23.4854 13.5963L24.5188 12.3896L24.0688 12.0613L24.7854 11.4071L24.2271 10.9696L24.9438 10.4213L24.4661 10.0088Z" fill="#763D16" stroke="#763D16" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M2.76562 6.49714L3.5323 10.0088L3.0473 10.4213L3.76396 10.9696L3.21396 11.4071L3.9306 12.0613L3.4806 12.3896L4.50563 13.5963L9.1306 12.2538L12.3973 9.36214L3.89896 3.17188L2.76562 6.49714Z" fill="#763D16" stroke="#763D16" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M23.4851 13.5966L18.8601 12.2541L20.2351 14.3299L18.1934 18.7549L20.8518 18.7132H25.0351L23.4851 13.5966Z" fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9.13229 12.2541L4.50729 13.5966L2.97461 18.7132H7.14979L9.79896 18.7549L7.75729 14.3299L9.13229 12.2541Z" fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15.3008 14.5581L15.5925 9.36147L16.9425 5.80957H11.0664L12.3997 9.36147L12.7081 14.5581L12.8164 16.1565L12.8247 20.3897H15.1664L15.183 16.1565L15.3008 14.5581Z" fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  rabby: (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="28" height="28" rx="6" fill="#8697FF"/>
      <path d="M19.8 10.5C19.8 8.567 18.233 7 16.3 7H9.8C8.2 7 7 8.5 7 10.1C7 11.4 7.8 12.5 8.9 12.9C7.6 13.4 6.7 14.7 6.7 16.1C6.7 18.033 8.267 19.6 10.2 19.6H11.9L10.5 21.5C10.3 21.8 10.5 22.2 10.9 22.2H12.7C12.9 22.2 13.1 22.1 13.2 21.9L15.1 19.6H17.3C19.233 19.6 20.8 18.033 20.8 16.1C20.8 14.7 19.9 13.5 18.6 12.9C19.4 12.4 19.8 11.5 19.8 10.5Z" fill="white"/>
      <circle cx="11.5" cy="12" r="1.2" fill="#8697FF"/>
      <circle cx="16" cy="12" r="1.2" fill="#8697FF"/>
    </svg>
  ),
  coinbase: (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="28" height="28" rx="6" fill="#0052FF"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M14 22C18.4183 22 22 18.4183 22 14C22 9.58172 18.4183 6 14 6C9.58172 6 6 9.58172 6 14C6 18.4183 9.58172 22 14 22ZM12 11.5C11.7239 11.5 11.5 11.7239 11.5 12V16C11.5 16.2761 11.7239 16.5 12 16.5H16C16.2761 16.5 16.5 16.2761 16.5 16V12C16.5 11.7239 16.2761 11.5 16 11.5H12Z" fill="white"/>
    </svg>
  ),
  walletconnect: (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="28" height="28" rx="6" fill="#3B99FC"/>
      <path d="M9.2 11.3C12.1 8.4 16.9 8.4 19.8 11.3L20.2 11.7C20.3 11.8 20.3 12 20.2 12.1L19 13.3C18.9 13.4 18.8 13.4 18.7 13.3L18.2 12.8C16.1 10.7 12.8 10.7 10.7 12.8L10.2 13.3C10.1 13.4 10 13.4 9.9 13.3L8.7 12.1C8.6 12 8.6 11.8 8.7 11.7L9.2 11.3ZM22 13.6L23.1 14.7C23.2 14.8 23.2 15 23.1 15.1L18.3 19.9C18.1 20.1 17.8 20.1 17.6 19.9L14.2 16.5C14.2 16.4 14.1 16.4 14 16.5L10.6 19.9C10.4 20.1 10.1 20.1 9.9 19.9L5.1 15.1C5 15 5 14.8 5.1 14.7L6.2 13.6C6.3 13.5 6.5 13.5 6.6 13.6L10 17C10 17.1 10.1 17.1 10.2 17L13.6 13.6C13.8 13.4 14.1 13.4 14.3 13.6L17.7 17C17.8 17.1 17.9 17.1 17.9 17L21.3 13.6C21.5 13.5 21.7 13.5 21.8 13.6L22 13.6Z" fill="white"/>
    </svg>
  ),
  injected: (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="28" height="28" rx="6" fill="#627EEA"/>
      <path d="M14 5L13.8 5.7V17.5L14 17.7L19.5 14.5L14 5Z" fill="white" fillOpacity="0.6"/>
      <path d="M14 5L8.5 14.5L14 17.7V11.8V5Z" fill="white"/>
      <path d="M14 18.7L13.9 18.8V23L14 23.3L19.5 15.5L14 18.7Z" fill="white" fillOpacity="0.6"/>
      <path d="M14 23.3V18.7L8.5 15.5L14 23.3Z" fill="white"/>
      <path d="M14 17.7L19.5 14.5L14 11.8V17.7Z" fill="white" fillOpacity="0.2"/>
      <path d="M8.5 14.5L14 17.7V11.8L8.5 14.5Z" fill="white" fillOpacity="0.6"/>
    </svg>
  ),
};

interface WalletState {
  address: string | null;
  chainId: number | null;
  isConnecting: boolean;
  isConnected: boolean;
}

declare global {
  interface Window {
    ethereum?: {
      isMetaMask?: boolean;
      isRabby?: boolean;
      isCoinbaseWallet?: boolean;
      request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
      on: (event: string, callback: (...args: unknown[]) => void) => void;
      removeListener: (event: string, callback: (...args: unknown[]) => void) => void;
    };
  }
}

const MONAD_CHAIN = {
  chainId: '0x9F2',
  chainName: 'Monad',
  nativeCurrency: {
    name: 'MON',
    symbol: 'MON',
    decimals: 18,
  },
  rpcUrls: ['https://rpc.monad.xyz'],
  blockExplorerUrls: ['https://monadvision.com'],
};

export function WalletConnect() {
  const [wallet, setWallet] = useState<WalletState>({
    address: null,
    chainId: null,
    isConnecting: false,
    isConnected: false,
  });
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Check if already connected on mount
  useEffect(() => {
    const checkConnection = async () => {
      if (typeof window.ethereum !== 'undefined') {
        try {
          const accounts = await window.ethereum.request({ method: 'eth_accounts' }) as string[];
          if (accounts.length > 0) {
            const chainId = await window.ethereum.request({ method: 'eth_chainId' }) as string;
            setWallet({
              address: accounts[0],
              chainId: parseInt(chainId, 16),
              isConnecting: false,
              isConnected: true,
            });
          }
        } catch {
          // Not connected
        }
      }
    };
    checkConnection();
  }, []);

  // Listen for account and chain changes
  useEffect(() => {
    if (typeof window.ethereum !== 'undefined') {
      const handleAccountsChanged = (accounts: unknown) => {
        const accs = accounts as string[];
        if (accs.length === 0) {
          setWallet({ address: null, chainId: null, isConnecting: false, isConnected: false });
        } else {
          setWallet(prev => ({ ...prev, address: accs[0], isConnected: true }));
        }
      };

      const handleChainChanged = (chainId: unknown) => {
        setWallet(prev => ({ ...prev, chainId: parseInt(chainId as string, 16) }));
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        window.ethereum?.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum?.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, []);

  const connectWallet = useCallback(async (walletType: 'metamask' | 'rabby' | 'coinbase' | 'walletconnect' | 'injected') => {
    if (typeof window.ethereum === 'undefined') {
      // Open wallet download page based on type
      const downloadUrls: Record<string, string> = {
        metamask: 'https://metamask.io/download/',
        rabby: 'https://rabby.io/',
        coinbase: 'https://www.coinbase.com/wallet',
        walletconnect: 'https://walletconnect.com/',
        injected: 'https://metamask.io/download/',
      };
      window.open(downloadUrls[walletType], '_blank');
      return;
    }

    setWallet(prev => ({ ...prev, isConnecting: true }));

    try {
      // Request account access
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' }) as string[];
      const chainId = await window.ethereum.request({ method: 'eth_chainId' }) as string;

      // Try to switch to Monad chain
      try {
        await window.ethereum.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: MONAD_CHAIN.chainId }],
        });
      } catch (switchError: unknown) {
        // Chain not added, try to add it
        const err = switchError as { code?: number };
        if (err.code === 4902) {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [MONAD_CHAIN],
          });
        }
      }

      const finalChainId = await window.ethereum.request({ method: 'eth_chainId' }) as string;

      setWallet({
        address: accounts[0],
        chainId: parseInt(finalChainId, 16),
        isConnecting: false,
        isConnected: true,
      });
      setOpen(false);
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      setWallet(prev => ({ ...prev, isConnecting: false }));
    }
  }, []);

  const disconnectWallet = useCallback(() => {
    setWallet({
      address: null,
      chainId: null,
      isConnecting: false,
      isConnected: false,
    });
  }, []);

  const copyAddress = useCallback(() => {
    if (wallet.address) {
      navigator.clipboard.writeText(wallet.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [wallet.address]);

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const wallets = [
    { id: 'metamask' as const, name: 'MetaMask', logo: WalletLogos.metamask, popular: true },
    { id: 'rabby' as const, name: 'Rabby Wallet', logo: WalletLogos.rabby, popular: true },
    { id: 'coinbase' as const, name: 'Coinbase Wallet', logo: WalletLogos.coinbase, popular: false },
    { id: 'walletconnect' as const, name: 'WalletConnect', logo: WalletLogos.walletconnect, popular: false },
    { id: 'injected' as const, name: 'Browser Wallet', logo: WalletLogos.injected, popular: false },
  ];

  if (wallet.isConnected && wallet.address) {
    return (
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5">
          <div className={`h-2 w-2 rounded-full ${wallet.chainId === 2546 ? 'bg-green-500' : 'bg-yellow-500'}`} />
          <span className="font-mono text-sm text-foreground">{formatAddress(wallet.address)}</span>
          <button
            type="button"
            onClick={copyAddress}
            className="text-muted-foreground hover:text-foreground"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-green-500" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
          <a
            href={`https://monadvision.com/address/${wallet.address}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={disconnectWallet}
          className="h-8 w-8 text-muted-foreground hover:text-destructive"
        >
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="gap-2">
          <Wallet className="h-4 w-4" />
          Connect
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Connect Wallet</DialogTitle>
          <DialogDescription>
            Connect your EVM wallet to interact with PACT on Monad
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 py-4">
          {/* Popular wallets */}
          <div className="text-xs font-medium text-muted-foreground">Popular</div>
          {wallets.filter(w => w.popular).map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => connectWallet(w.id)}
              disabled={wallet.isConnecting}
              className="flex items-center gap-3 rounded-lg border border-border bg-card p-3 transition-colors hover:bg-muted/50 disabled:opacity-50"
            >
              {w.logo}
              <span className="font-medium text-foreground">{w.name}</span>
              {wallet.isConnecting && (
                <span className="ml-auto text-xs text-muted-foreground">Connecting...</span>
              )}
            </button>
          ))}
          
          {/* Other wallets */}
          <div className="mt-2 text-xs font-medium text-muted-foreground">Other Options</div>
          {wallets.filter(w => !w.popular).map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => connectWallet(w.id)}
              disabled={wallet.isConnecting}
              className="flex items-center gap-3 rounded-lg border border-border bg-card p-3 transition-colors hover:bg-muted/50 disabled:opacity-50"
            >
              {w.logo}
              <span className="font-medium text-foreground">{w.name}</span>
            </button>
          ))}
        </div>
        <div className="text-center text-xs text-muted-foreground">
          By connecting, you agree to the Terms of Service
        </div>
      </DialogContent>
    </Dialog>
  );
}
