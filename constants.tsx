
import { ActivityItem, NetworkStatus, QuickStat, Project } from './types';

export const ACTIVITIES: ActivityItem[] = [
  {
    id: '1',
    type: 'deployment',
    title: 'Deployment Successful',
    description: 'Project on Walrus Testnet',
    projectName: 'Hydra-Core',
    time: '2 mins ago',
    icon: 'check_circle',
    iconColor: 'text-emerald-500 bg-emerald-500/10',
  },
  {
    id: '2',
    type: 'storage',
    title: 'Blob Committed',
    description: '1.2GB static assets stored to Sui/Walrus',
    time: '1 hour ago',
    icon: 'storage',
    iconColor: 'text-primary bg-primary/10',
  },
  {
    id: '3',
    type: 'alert',
    title: 'Low Balance Alert',
    description: 'Sui Gas balance below 5.0 SUI',
    time: '3 hours ago',
    icon: 'warning',
    iconColor: 'text-amber-500 bg-amber-500/10',
  },
  {
    id: '4',
    type: 'audit',
    title: 'AI Audit Complete',
    description: 'Suggested 3 performance optimizations',
    time: 'Yesterday',
    icon: 'auto_fix_high',
    iconColor: 'text-blue-500 bg-blue-500/10',
  },
];

export const NETWORKS: NetworkStatus[] = [
  {
    name: 'Walrus Protocol',
    status: 'Online',
    latency: '42ms',
    icon: 'hub',
  },
  {
    name: 'Sui Network',
    status: 'Mainnet',
    epoch: 342,
    icon: 'account_tree',
  },
];

export const STATS: QuickStat[] = [
  { label: 'STORAGE', value: '4.8 GB', progress: 48 },
  { label: 'ACTIVE BLOBS', value: '128' },
  { label: 'SUI GAS', value: '24.5', subtext: 'SUI Available' },
  { label: 'HUB CREDITS', value: '8.4k', subtext: 'Premium Plan' },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    name: 'NFT-Marketplace-Sui',
    description: 'Aggregated secondary market for Walrus-native media assets.',
    status: 'Live',
    storage: '1.2 TB',
    deploys: 42,
    icon: 'account_balance_wallet',
    iconBg: 'bg-emerald-500/10',
    iconColor: 'text-emerald-500',
  },
  {
    id: '2',
    name: 'Walrus-Docs-Portal',
    description: 'Documentation and SDK landing page deployed on decentralized storage.',
    status: 'Staging',
    storage: '250 MB',
    deploys: 12,
    icon: 'language',
    iconBg: 'bg-blue-500/10',
    iconColor: 'text-blue-400',
  },
  {
    id: '3',
    name: 'Decentralized-DB',
    description: 'Object storage proof-of-concept for relational data over Walrus blobs.',
    status: 'Pending',
    storage: '0 GB',
    deploys: 2,
    icon: 'database',
    iconBg: 'bg-amber-500/10',
    iconColor: 'text-amber-500',
  },
  {
    id: '4',
    name: 'ClickWal-Analytics',
    description: 'Real-time usage monitoring for Walrus network health and node efficiency.',
    status: 'Live',
    storage: '4.5 TB',
    deploys: 105,
    icon: 'monitoring',
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
  },
];
