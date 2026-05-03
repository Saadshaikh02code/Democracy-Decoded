import type { CivicStat } from '../types';

export const civicStats: CivicStat[] = [
  {
    id: 'stat-1',
    label: 'Registered Voters',
    value: 960,
    suffix: 'M+',
    description: 'India has the world\'s largest electorate with over 960 million registered voters',
    icon: 'Users',
  },
  {
    id: 'stat-2',
    label: 'Polling Stations',
    value: 1.05,
    suffix: 'M',
    description: 'Over 1 million polling stations are set up across the country for each election',
    icon: 'MapPin',
  },
  {
    id: 'stat-3',
    label: 'Constituencies',
    value: 543,
    suffix: '',
    description: 'The Lok Sabha has 543 elected constituencies across all states and union territories',
    icon: 'Landmark',
  },
  {
    id: 'stat-4',
    label: 'Political Parties',
    value: 2700,
    suffix: '+',
    description: 'India has over 2700 registered political parties, though only a fraction contest elections',
    icon: 'Flag',
  },
  {
    id: 'stat-5',
    label: 'First-Time Voters',
    value: 150,
    suffix: 'M+',
    description: 'Over 150 million first-time voters were eligible in the 2024 general elections',
    icon: 'UserPlus',
  },
  {
    id: 'stat-6',
    label: 'EVMs Deployed',
    value: 5.5,
    suffix: 'M+',
    description: 'Over 5.5 million EVMs and VVPATs are deployed across the country for elections',
    icon: 'Monitor',
  },
];
