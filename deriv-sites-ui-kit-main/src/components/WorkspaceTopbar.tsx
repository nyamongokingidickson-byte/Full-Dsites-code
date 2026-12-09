import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { workspaceTopLinks } from "@/components/WorkspaceNav";

export default function WorkspaceTopbar() {
  const { pathname } = useLocation();
  const { signOut } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const handleSignOut = async () => {
    await signOut();
    toast({ title: "Signed out", description: "You have been signed out successfully." });
    navigate("/auth");
  };
  return <header className="sticky top-0 z-20 hidden h-16 items-center justify-center border-b border-white/[.06] bg-[#101116]/95 px-8 backdrop-blur lg:flex">
    <nav aria-label="Quick navigation" className="flex h-full items-center gap-8">{workspaceTopLinks.map(item => <Link key={item.path} to={item.path} aria-current={pathname === item.path ? "page" : undefined} className={`flex h-full items-center border-b-2 text-xs font-medium transition-colors ${pathname === item.path ? "border-[#a49df8] text-white" : "border-transparent text-[#a4a4b3] hover:text-white"}`}>{item.label}</Link>)}</nav>
    <button type="button" onClick={handleSignOut} className="absolute right-8 text-xs font-medium text-[#c7c6d4] hover:text-white">Log out</button>
  </header>;
}
