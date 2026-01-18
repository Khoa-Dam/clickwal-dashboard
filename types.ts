
export interface ActivityItem {
  id: string;
  type: 'deployment' | 'storage' | 'alert' | 'audit';
  title: string;
  description: string;
  projectName?: string;
  time: string;
  icon: string;
  iconColor: string;
}

export interface NetworkStatus {
  name: string;
  status: 'Online' | 'Mainnet' | 'Offline';
  latency?: string;
  epoch?: number;
  icon: string;
}

export interface QuickStat {
  label: string;
  value: string;
  subtext?: string;
  progress?: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'Live' | 'Staging' | 'Pending';
  storage: string;
  deploys: number;
  icon: string;
  iconBg: string;
  iconColor: string;
}
