import {
  Activity,
  BarChart3,
  BookOpen,
  Code2,
  Database,
  GitBranch,
  Gauge,
  Layers,
  Terminal,
  Wrench,
  Zap,
  Settings,
} from 'lucide-react';

export const navLinks = [
  { label: 'Docs', path: '/', icon: Layers },
  { label: 'Billing', path: '/billing', icon: Database },
  { label: 'Team', path: '/team', icon: BookOpen },
];

export const navigationConfig = [
  {
    title: 'DWH Solutions',
    icon: Database,
    items: [
      { title: 'Lean DWH Solution', path: '/lean-dwh', icon: Layers },
      { title: 'Micro Batch Solution', path: '/micro-batch', icon: Activity },
      { title: 'dbt', path: '/dbt', icon: Code2 },
      { title: 'OpenFlow', path: '/openflow', icon: Zap },
    ],
  },
  {
    title: 'Knowledge Base Best Practices',
    icon: BookOpen,
    items: [
      {
        title: 'Management',
        path: '/management',
        icon: Settings,
        items: [
          { title: 'Account Management', path: '/account-management', icon: Settings },
          { title: 'Cost Management', path: '/cost-management', icon: BarChart3 },
          { title: 'Performance Management', path: '/performance-management', icon: Gauge },
        ],
      },
      { title: 'Migrations', path: '/migrations', icon: GitBranch },
      { title: 'Utils', path: '/utils', icon: Wrench },
      { title: 'DevOps', path: '/devops', icon: Terminal },
    ],
  },
  {
    title: 'Gen AI Solutions',
    icon: Zap,
    items: [{ title: 'Core AI Solutions', path: '/gen-ai', icon: Zap }],
  },
];