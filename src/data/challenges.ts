export interface Challenge {
  id: number
  title: string
  subtitle: string
  bgImage: string
  question: string
  answers: string[]
  correctIndex: number
  keywords?: string[]
}

export const CHALLENGES: Challenge[] = [
  {
    id: 1,
    title: 'The Genesis Block',
    subtitle: 'Ethereum Origins',
    bgImage: 'https://picsum.photos/seed/genesis/1920/1080',
    question: 'In what year was the Ethereum mainnet launched?',
    answers: ['2013', '2014', '2015', '2016'],
    correctIndex: 2,
  },
  {
    id: 2,
    title: 'The Smart Contract Oracle',
    subtitle: 'Smart Contracts',
    bgImage: 'https://picsum.photos/seed/oracle/1920/1080',
    question: 'What programming language is primarily used to write Ethereum smart contracts?',
    answers: ['Rust', 'Solidity', 'JavaScript', 'Python'],
    correctIndex: 1,
  },
  {
    id: 3,
    title: 'The DeFi Maze',
    subtitle: 'Decentralized Finance',
    bgImage: 'https://picsum.photos/seed/defimaze/1920/1080',
    question: 'What does AMM stand for in DeFi?',
    answers: [
      'Automated Money Market',
      'Automated Market Maker',
      'Autonomous Mining Module',
      'Assisted Market Management',
    ],
    correctIndex: 1,
  },
  {
    id: 4,
    title: 'The NFT Nexus',
    subtitle: 'Non-Fungible Tokens',
    bgImage: 'https://picsum.photos/seed/nftnexus/1920/1080',
    question: 'Which ERC standard defines Non-Fungible Tokens on Ethereum?',
    answers: ['ERC-20', 'ERC-721', 'ERC-1155', 'ERC-4626'],
    correctIndex: 1,
    keywords: ['erc20'],
  },
  {
    id: 5,
    title: 'The L2 Frontier',
    subtitle: 'Layer 2 Scaling',
    bgImage: 'https://picsum.photos/seed/l2frontier/1920/1080',
    question: 'Which Layer 2 technology uses validity proofs (ZK proofs) to verify state transitions?',
    answers: ['Optimistic Rollups', 'State Channels', 'ZK-Rollups', 'Plasma'],
    correctIndex: 2,
  },
]
