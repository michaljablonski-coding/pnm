import { LucideIcon } from "lucide-react";

export interface MenuItem {
  id: string;
  label: string;
  icon: LucideIcon;
  badge?: string;
  badgeColor?: string;
}

export interface Job {
  id: string;
  companyName: string;
  companyLogoUrl: string; // URL or placeholder color
  title: string;
  contractLength: string;
  salary: string;
  isSalaryHidden: boolean;
  postedDate: string;
  isUrgent: boolean;
  type: 'Sea' | 'Land' | 'Wind';
  department: string; // e.g. 'DECK', 'CATERING'
  location: string;
  
  // Details for modal
  joinDate: string;
  vesselType: string;
  agency: string;
  requirements: string[];
  experience: string;
  shipOwnerInfo: string;
  additionalInfo: string;
}

export interface StatsData {
  users: number;
  usersGrowth: number;
  offers: number;
  offersGrowth: number;
  agencies: number;
  agenciesGrowth: number;
}