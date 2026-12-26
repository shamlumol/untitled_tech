"use client";

import {
  Activity,
  BarChart3,
  Bell,
  CreditCard,
  FileText,
  Heart,
  Kanban,
  Layers,
  MessageCircle,
  Play,
  Radio,
  Receipt,
  RefreshCw,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  WifiOff,
  Zap,
} from "lucide-react";

const ICON_MAP = {
  barChart: BarChart3,
  radio: Radio,
  users: Users,
  creditCard: CreditCard,
  receipt: Receipt,
  activity: Activity,
  bell: Bell,
  sparkles: Sparkles,
  send: Send,
  zap: Zap,
  messageCircle: MessageCircle,
  play: Play,
  shield: ShieldCheck,
  layers: Layers,
  kanban: Kanban,
  heart: Heart,
  touch: Smartphone,
  wifi: WifiOff,
  fileText: FileText,
  refresh: RefreshCw,
};

export default function ProductIcon({ name, className = "w-4 h-4", style }) {
  const Icon = ICON_MAP[name] || Sparkles;
  return <Icon className={className} style={style} strokeWidth={1.65} />;
}
