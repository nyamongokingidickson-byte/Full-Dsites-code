import { Bell, Bot, Code, Globe, Headphones, LayoutGrid, Link2, Settings, Shield, Sparkles, type LucideIcon } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useAdminRole } from "@/hooks/useAdminRole";

type NavItem = { label: string; path: string; icon: LucideIcon; adminOnly?: boolean };
const sections: { label?: string; items: NavItem[] }[] = [
  { items: [
    { label: "Registered sites", path: "/dashboard", icon: LayoutGrid },
    { label: "App builder", path: "/builder", icon: Sparkles },
    { label: "Site setup", path: "/", icon: Globe },
    { label: "Custom domains", path: "/domains", icon: Link2 },
    { label: "XML trading bots", path: "/xml-bots", icon: Bot },
    { label: "Settings", path: "/settings", icon: Settings },
  ] },
  { label: "WORKSPACE", items: [
    { label: "API platforms", path: "/api-platforms", icon: Code },
    { label: "Platform updates", path: "/platform-updates", icon: Bell },
    { label: "Support", path: "/support", icon: Headphones },
    { label: "Admin", path: "/admin", icon: Shield, adminOnly: true },
  ] },
];

export function WorkspaceBrand() {
  return <Link to="/dashboard" className="flex items-center gap-2.5 px-4 py-5" aria-label="DerivSites dashboard">
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#8b84e8] text-sm font-bold text-white">D</span>
    <span><span className="block text-sm font-semibold leading-tight text-[#f3f2ff]">DerivSites</span><span className="block text-[11px] text-[#9c9bad]">App builder</span></span>
  </Link>;
}

export function WorkspaceNav({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation();
  const { isAdmin } = useAdminRole();
  return <nav aria-label="Workspace navigation" className="flex-1 space-y-5 overflow-y-auto px-3 py-3">
    {sections.map((section, index) => <div key={section.label ?? index}>
      {section.label && <p className="mb-2 px-3 text-[10px] font-bold tracking-[.15em] text-[#9991ef]">{section.label}</p>}
      <div className="space-y-1">{section.items.filter(item => !item.adminOnly || isAdmin).map(item => {
        const active = item.path === "/" ? pathname === "/" : pathname === item.path || pathname.startsWith(`${item.path}/`);
        return <Link key={item.path} to={item.path} onClick={onNavigate} aria-current={active ? "page" : undefined} className={cn("workspace-nav-link flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium text-[#a9aab8] transition-colors hover:bg-white/[.05] hover:text-white", active && "workspace-nav-active text-white")}><item.icon className="h-4 w-4 shrink-0" /><span>{item.label}</span></Link>;
      })}</div>
    </div>)}
  </nav>;
}

export const workspaceTopLinks = [
  { label: "Registered sites", path: "/dashboard", icon: LayoutGrid },
  { label: "Builder", path: "/builder", icon: Sparkles },
  { label: "Domains", path: "/domains", icon: Globe },
  { label: "Bots", path: "/xml-bots", icon: Bot },
] as const;
