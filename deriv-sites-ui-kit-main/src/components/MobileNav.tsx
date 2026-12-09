import { useState } from "react";
import { LogOut, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { WorkspaceBrand, WorkspaceNav } from "@/components/WorkspaceNav";

const MobileNav = () => {
  const [open, setOpen] = useState(false);
  const { signOut, user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const handleSignOut = async () => {
    await signOut();
    setOpen(false);
    toast({ title: "Signed out", description: "You have been signed out successfully." });
    navigate("/auth");
  };
  return <div className="workspace-theme fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-white/[.06] bg-[#101116] pr-4 lg:hidden">
    <WorkspaceBrand />
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild><button type="button" aria-label="Open navigation" className="rounded-lg p-2 text-[#e9e8f4] hover:bg-white/10"><Menu className="h-5 w-5" /></button></SheetTrigger>
      <SheetContent side="right" aria-describedby={undefined} className="workspace-theme flex w-[280px] flex-col border-white/10 bg-[#101116] p-0 text-[#f3f2ff]">
        <SheetTitle className="sr-only">Workspace navigation</SheetTitle>
        <WorkspaceBrand />
        <WorkspaceNav onNavigate={() => setOpen(false)} />
        <div className="border-t border-white/[.06] p-3">
          {user?.email && <p className="truncate px-3 pb-2 text-xs text-[#898a9c]">{user.email}</p>}
          <button type="button" onClick={handleSignOut} className="flex min-h-10 w-full items-center gap-3 rounded-lg px-3 text-sm text-[#a9aab8] hover:bg-white/[.05] hover:text-white"><LogOut className="h-4 w-4" /> Sign out</button>
        </div>
      </SheetContent>
    </Sheet>
  </div>;
};
export default MobileNav;
