import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { WorkspaceBrand, WorkspaceNav } from "@/components/WorkspaceNav";

const Sidebar = () => {
  const { signOut, user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const handleSignOut = async () => {
    await signOut();
    toast({ title: "Signed out", description: "You have been signed out successfully." });
    navigate("/auth");
  };
  return <aside className="workspace-theme fixed bottom-0 left-0 top-0 z-30 hidden w-[230px] flex-col border-r border-white/[.06] bg-[#101116] lg:flex">
    <WorkspaceBrand />
    <WorkspaceNav />
    <div className="border-t border-white/[.06] p-3">
      {user?.email && <p className="truncate px-3 pb-2 text-xs text-[#898a9c]" title={user.email}>{user.email}</p>}
      <button type="button" onClick={handleSignOut} className="flex min-h-10 w-full items-center gap-3 rounded-lg px-3 text-sm text-[#a9aab8] hover:bg-white/[.05] hover:text-white"><LogOut className="h-4 w-4" /> Sign out</button>
    </div>
  </aside>;
};
export default Sidebar;
