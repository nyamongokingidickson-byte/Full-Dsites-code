const hostnamePattern = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;

/** Accept a hostname or a bare HTTP(S) origin, never silently discard a path or credentials. */
export function normalizeDomainInput(input: string): string | null {
  const value = input.trim();
  if (!value) return null;
  let hostname = value.toLowerCase();
  if (value.includes("://")) {
    try {
      const url = new URL(value);
      if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.port || (url.pathname && url.pathname !== "/") || url.search || url.hash) return null;
      hostname = url.hostname.toLowerCase();
    } catch {
      return null;
    }
  }
  hostname = hostname.replace(/\.$/, "");
  return hostnamePattern.test(hostname) ? hostname : null;
}

export function netlifySubdomain(siteName?: string | null, siteUrl?: string | null): string | null {
  if (siteName && /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(siteName)) return `${siteName.toLowerCase()}.netlify.app`;
  try {
    const url = new URL(siteUrl || "");
    const host = url.hostname.toLowerCase();
    return url.protocol === "https:" && /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.netlify\.app$/.test(host) ? host : null;
  } catch {
    return null;
  }
}

export type DnsRecord = { type: string; host: string; value: string; note?: string };
export type DnsGuidance =
  | { status: "invalid_domain" | "invalid_zone" | "zone_mismatch" | "not_provisioned" | "target_unavailable" }
  | { status: "ready"; kind: "apex" | "subdomain"; records: DnsRecord[] };

export function getNetlifyDnsGuidance(domainInput: string, zoneInput: string, integration: { status?: string | null; netlify_site_name?: string | null; netlify_site_url?: string | null } | null | undefined): DnsGuidance {
  const domain = normalizeDomainInput(domainInput);
  if (!domain) return { status: "invalid_domain" };
  const zone = normalizeDomainInput(zoneInput);
  if (!zone) return { status: "invalid_zone" };
  if (domain !== zone && !domain.endsWith(`.${zone}`)) return { status: "zone_mismatch" };
  if (integration?.status !== "connected") return { status: "not_provisioned" };
  if (domain === zone) return { status: "ready", kind: "apex", records: [
    { type: "ALIAS / ANAME / flattened CNAME", host: "@", value: "apex-loadbalancer.netlify.com", note: "Recommended if your DNS provider supports it." },
    { type: "A", host: "@", value: "75.2.60.5", note: "Alternative if your provider does not support the recommended record; use one option, not both." },
  ] };
  const target = netlifySubdomain(integration.netlify_site_name, integration.netlify_site_url);
  if (!target) return { status: "target_unavailable" };
  return { status: "ready", kind: "subdomain", records: [{ type: "CNAME", host: domain.slice(0, -(zone.length + 1)), value: target }] };
}
