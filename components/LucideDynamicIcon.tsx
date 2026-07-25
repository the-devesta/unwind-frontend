import React from 'react';
import {
  UserPlus,
  FileText,
  FileSignature,
  CheckCircle2,
  Sprout,
  TrendingUp,
  Crown,
  Receipt,
  Clock,
  Wand2,
  LayoutDashboard,
  Users,
  GitBranch,
  ShieldCheck,
  Search,
  Bell,
  Plus,
  ArrowRight,
  ArrowLeft,
  Check,
  Award,
  Sparkles,
  GitCommit,
  MessageSquare,
  AlertCircle,
  Send,
  Rocket,
  RefreshCw,
  Wallet,
  ArrowUpRight,
  Settings,
  LucideProps,
} from 'lucide-react';

interface LucideDynamicIconProps extends LucideProps {
  name: string;
}

export const LucideDynamicIcon: React.FC<LucideDynamicIconProps> = ({ name, ...props }) => {
  switch (name) {
    case 'user-plus':
      return <UserPlus {...props} />;
    case 'file-text':
      return <FileText {...props} />;
    case 'file-signature':
      return <FileSignature {...props} />;
    case 'check-circle-2':
      return <CheckCircle2 {...props} />;
    case 'sprout':
      return <Sprout {...props} />;
    case 'trending-up':
      return <TrendingUp {...props} />;
    case 'crown':
      return <Crown {...props} />;
    case 'receipt':
      return <Receipt {...props} />;
    case 'clock':
      return <Clock {...props} />;
    case 'wand-2':
      return <Wand2 {...props} />;
    case 'layout-dashboard':
      return <LayoutDashboard {...props} />;
    case 'users':
      return <Users {...props} />;
    case 'git-branch':
      return <GitBranch {...props} />;
    case 'shield-check':
      return <ShieldCheck {...props} />;
    case 'search':
      return <Search {...props} />;
    case 'bell':
      return <Bell {...props} />;
    case 'plus':
      return <Plus {...props} />;
    case 'arrow-right':
      return <ArrowRight {...props} />;
    case 'arrow-left':
      return <ArrowLeft {...props} />;
    case 'check':
      return <Check {...props} />;
    case 'award':
      return <Award {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'git-commit':
      return <GitCommit {...props} />;
    case 'message-square':
      return <MessageSquare {...props} />;
    case 'alert-circle':
      return <AlertCircle {...props} />;
    case 'send':
      return <Send {...props} />;
    case 'rocket':
      return <Rocket {...props} />;
    case 'refresh-cw':
      return <RefreshCw {...props} />;
    case 'wallet':
      return <Wallet {...props} />;
    case 'arrow-up-right':
      return <ArrowUpRight {...props} />;
    case 'settings':
      return <Settings {...props} />;
    default:
      return <FileText {...props} />;
  }
};
