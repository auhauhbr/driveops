import {
  BarChart3,
  CarFront,
  Gauge,
  Map,
  Route,
  Settings,
  Target,
  WalletCards,
  type LucideIcon,
} from "lucide-react";

export type NavigationItem = {
  href: string;
  icon: LucideIcon;
  label: string;
  shortLabel?: string;
};

export const mainNavigation: NavigationItem[] = [
  { href: "/dashboard", icon: Gauge, label: "Visão geral", shortLabel: "Home" },
  { href: "/journey", icon: Route, label: "Jornada" },
  { href: "/map", icon: Map, label: "Mapa" },
  { href: "/rides", icon: CarFront, label: "Corridas" },
  { href: "/analytics", icon: BarChart3, label: "Analytics" },
  { href: "/costs", icon: WalletCards, label: "Custos" },
  { href: "/goals", icon: Target, label: "Metas" },
];

export const utilityNavigation: NavigationItem[] = [
  { href: "/settings", icon: Settings, label: "Configurações", shortLabel: "Perfil" },
];

export const pageTitles: Record<string, string> = Object.fromEntries(
  [...mainNavigation, ...utilityNavigation].map(({ href, label }) => [href, label]),
);
