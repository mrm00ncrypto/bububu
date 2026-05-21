import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { mainnet, sepolia } from 'wagmi/chains'

export const config = getDefaultConfig({
  appName: 'help V1talik',
  projectId: import.meta.env.VITE_WALLET_CONNECT_PROJECT_ID ?? 'demo',
  chains: [mainnet, sepolia],
  ssr: false,
})
