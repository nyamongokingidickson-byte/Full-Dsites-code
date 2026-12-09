import { useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { canSelectTemplate, findTemplate } from "@reef-sites/template-registry";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

type Plan = "partnership_monthly" | "one_time";

export default function NewSite() {
  const [params] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [creating, setCreating] = useState(false);
  const state = location.state as { plan?: Plan } | null;
  const templateId = params.get("template") || "deriv-bot";
  const templateVersion = params.get("version") || "1.0.0";
  const template = findTemplate(templateId, templateVersion);
  const selectable = canSelectTemplate(templateId, templateVersion);
  const plan = state?.plan === "one_time" ? "one_time" : "partnership_monthly";

  const createDraft = async (event: React.FormEvent) => {
    event.preventDefault();
    if (creating) return;
    const siteName = name.trim();
    if (!user || !selectable || siteName.length < 2 || siteName.length > 120) {
      toast.error("Enter a site name between 2 and 120 characters and choose an available template.");
      return;
    }
    setCreating(true);
    try {
      // The generated Supabase types predate the multi-tenant migration.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const db = supabase as any;
      const { data: memberships, error: membershipError } = await db.from("organisation_members").select("organisation_id").eq("user_id", user.id).eq("status", "active").in("role", ["tenant_owner", "tenant_developer"]).limit(1);
      if (membershipError) throw membershipError;
      let organisationId = memberships?.[0]?.organisation_id;
      if (!organisationId) {
        const { data, error } = await db.rpc("create_personal_organisation", { _name: `${user.email?.split("@")[0] || "My"} sites` });
        if (error) throw error;
        organisationId = data;
      }
      const { data: site, error } = await db.from("sites").insert({ user_id: user.id, organisation_id: organisationId, name: siteName, status: "draft" }).select("id").single();
      if (error) throw error;
      navigate(`/sites/${site.id}/wizard`, { replace: true, state: { initialPlan: plan, initialTemplate: { id: templateId, version: templateVersion } } });
    } catch (error) {
      const message = error instanceof Error ? error.message : typeof error === "object" && error && "message" in error ? String(error.message) : "Unable to create a draft.";
      toast.error(message);
      setCreating(false);
    }
  };

  return <div className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6">
    <Link to="/builder" className="inline-flex items-center gap-2 text-sm text-[#b5aff3] hover:text-white"><ArrowLeft className="h-4 w-4" />Back to templates</Link>
    <p className="mt-8 text-xs font-bold uppercase tracking-[.15em] text-[#aaa2ff]">New site</p>
    <h1 className="mt-2 text-2xl font-semibold text-white">Create your site draft</h1>
    <p className="mt-2 text-sm leading-6 text-[#aaaabb]">Start with a name. You can configure branding, bots, Deriv settings and a domain in the next steps.</p>
    <form onSubmit={createDraft} className="mt-6 space-y-5 rounded-xl border border-white/10 bg-[#171b29] p-5 sm:p-6">
      <div><p className="text-xs text-[#a8a9bb]">Template</p><p className="mt-1 font-medium text-white">{template?.name || "Unknown template"}</p><p className="mt-1 text-xs text-[#a8a9bb]">{selectable ? "Available for site setup" : "This template is not available for deployment."}</p></div>
      <div className="space-y-2"><Label htmlFor="site-name">Site name</Label><Input id="site-name" value={name} onChange={event => setName(event.target.value)} placeholder="My trading site" minLength={2} maxLength={120} autoComplete="organization" required /></div>
      <p className="text-xs leading-5 text-[#a8a9bb]">Creating a draft does not purchase a domain, collect payment or publish a site. Those services require separate configuration and confirmation.</p>
      <Button type="submit" disabled={!selectable || creating}>{creating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}Create draft <ArrowRight className="ml-2 h-4 w-4" /></Button>
    </form>
  </div>;
}
