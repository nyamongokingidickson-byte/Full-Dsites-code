import { useState } from "react";
import { Copy, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { getNetlifyDnsGuidance, normalizeDomainInput } from "@/lib/dns-guidance";

type Integration = { status?: string | null; netlify_site_name?: string | null; netlify_site_url?: string | null } | null | undefined;

export default function DnsInstructions({ domain, integration, loading, error, siteId, theme = "light" }: { domain: string; integration: Integration; loading?: boolean; error?: boolean; siteId: string; theme?: "light" | "dark" }) {
  const [zone, setZone] = useState("");
  const guidance = getNetlifyDnsGuidance(domain, zone, integration);
  const light = theme === "light";
  const copy = async (value: string) => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard is not available");
      await navigator.clipboard.writeText(value);
      toast.success("Copied");
    } catch {
      toast.error("Could not copy; select the value and copy it manually.");
    }
  };
  const labelClass = light ? "text-slate-700" : "text-slate-200";
  const mutedClass = light ? "text-slate-600" : "text-slate-400";
  return <section className={`space-y-4 rounded-lg border p-4 sm:p-5 ${light ? "border-slate-200 bg-slate-50 text-slate-950" : "border-white/10 bg-white/5 text-white"}`} aria-labelledby="dns-instructions-title">
    <div><h3 id="dns-instructions-title" className="font-semibold">DNS records for your domain provider</h3><p className={`mt-1 text-sm leading-6 ${mutedClass}`}>Save your domain, provision the hosting project, and confirm the domain is assigned to that project in Netlify before changing DNS. DNS settings do not purchase or verify a domain.</p></div>
    <div className="space-y-1.5"><label htmlFor="dns-zone" className={`text-sm font-medium ${labelClass}`}>DNS zone managed at your provider</label><input id="dns-zone" value={zone} onChange={event => setZone(event.target.value)} onBlur={() => { const value = normalizeDomainInput(zone); if (value) setZone(value); }} placeholder="example.com" autoCapitalize="none" spellCheck={false} className={`h-10 w-full rounded-md border px-3 text-sm ${light ? "border-slate-300 bg-white text-slate-950" : "border-white/20 bg-[#10131e] text-white"}`} /><p className={`text-xs ${mutedClass}`}>Enter the exact DNS zone shown by your provider, for example example.co.ke. We use it to calculate the host name; we do not automatically detect your DNS provider.</p></div>
    {loading ? <p className={`text-sm ${mutedClass}`}>Loading hosting details…</p> : error ? <p role="alert" className="text-sm text-red-500">Could not load hosting details. Open deployment settings and try again.</p> : guidance.status === "invalid_domain" ? <p className={`text-sm ${mutedClass}`}>Enter a valid site domain above to see the records.</p> : guidance.status === "invalid_zone" ? <p className={`text-sm ${mutedClass}`}>Enter the DNS zone to see the records.</p> : guidance.status === "zone_mismatch" ? <p role="alert" className="text-sm text-amber-600">The site domain must be the DNS zone or a subdomain of it. Check both names.</p> : guidance.status === "not_provisioned" ? <p className={`text-sm ${mutedClass}`}>A connected Netlify site is required before records are shown. Save this draft and use <Link className="font-semibold underline" to={`/sites/${siteId}/config`}>deployment settings</Link> to provision it.</p> : guidance.status === "target_unavailable" ? <p className={`text-sm ${mutedClass}`}>The Netlify site address is not available. Check its production domain settings in Netlify before creating a CNAME.</p> : guidance.status === "ready" ? <div className="space-y-3">
      <p className={`text-sm ${mutedClass}`}>{guidance.kind === "apex" ? "For the root domain, choose the recommended record or the A-record fallback—not both." : "For this subdomain, add the following CNAME to the DNS zone you entered."}</p>
      <div className="space-y-3">{guidance.records.map(record => <div key={record.type} className={`rounded-md border p-3 ${light ? "border-slate-200 bg-white" : "border-white/10 bg-[#10131e]"}`}><div className="grid gap-3 sm:grid-cols-[1fr_1fr_2fr]"><div><p className={`text-xs ${mutedClass}`}>Type</p><p className="mt-1 break-words text-sm font-semibold">{record.type}</p></div><div><p className={`text-xs ${mutedClass}`}>Host / Name</p><p className="mt-1 break-all text-sm font-semibold">{record.host}</p></div><div><p className={`text-xs ${mutedClass}`}>Value / Target</p><div className="mt-1 flex flex-wrap items-center gap-2"><code className="break-all text-sm">{record.value}</code><button type="button" onClick={() => void copy(record.value)} aria-label={`Copy ${record.type} value`} className={`rounded p-1 ${light ? "hover:bg-slate-100" : "hover:bg-white/10"}`}><Copy className="h-4 w-4" /></button></div></div></div>{record.note && <p className={`mt-3 text-xs ${mutedClass}`}>{record.note}</p>}</div>)}</div>
      <p className={`text-xs leading-5 ${mutedClass}`}>Use your provider’s automatic/default TTL. Check existing records and Netlify’s site-specific instructions before making changes; do not remove unrelated mail records. DNS changes can take up to 24 hours to propagate. HTTPS and domain ownership still need verification.</p>
    </div> : null}
    <a href="https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/" target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 text-xs font-medium underline ${light ? "text-sky-700" : "text-violet-300"}`}>Netlify external DNS instructions <ExternalLink className="h-3 w-3" /></a>
  </section>;
}
