import type { LucideIcon } from 'lucide-react';
import {
  ShieldCheck,
  Building2,
  TrendingUp,
  Users,
  Bone,
  DollarSign,
  UserPlus,
  FileCheck,
  Monitor,
  Briefcase,
  PiggyBank,
  GraduationCap,
  UserCog,
} from 'lucide-react';

export const serviceIcons: Record<string, LucideIcon> = {
  ShieldCheck,
  Building2,
  TrendingUp,
  Users,
  Bone,
  DollarSign,
  UserPlus,
  FileCheck,
  Monitor,
  Briefcase,
  PiggyBank,
  GraduationCap,
  UserCog,
};

export function getServiceIcon(name: string): LucideIcon | undefined {
  return serviceIcons[name];
}
