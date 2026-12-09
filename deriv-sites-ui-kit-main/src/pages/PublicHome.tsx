import { ArrowDownRight, ArrowRight, Bot, Boxes, ChartNoAxesCombined, Check, ExternalLink, Globe2, Menu, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { TEMPLATE_REGISTRY } from "@reef-sites/template-registry";

const steps = [
  { number: "01", title: "Pick a template", description: "Choose a trading platform that fits the experience you want to create." },
  { number: "02", title: "Brand & configure", description: "Add your own colors, logo, domain, and Deriv application details." },
  { number: "03", title: "Publish your site", description: "Review your configuration and follow the deployment status from your dashboard." },
];

const benefits = [
  { icon: Boxes, title: "White-label sites", description: "Bring your own identity to a shared trading platform." },
  { icon: Bot, title: "Your bot library", description: "Import and manage XML bots for your customer sites." },
  { icon: ChartNoAxesCombined, title: "Trading tools", description: "Configure available trading tools for your site." },
  { icon: ShieldCheck, title: "Domains & OAuth", description: "Configure your domain and Deriv application in one workflow." },
];

const PublicHome = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="public-home min-h-screen bg-[#f8faf9] text-[#101c19]">
      <header className="public-header sticky top-0 z-40 border-b border-[#dfe8e3] bg-[#f8faf9]/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 sm:px-8">
          <Link to="/" className="flex items-center gap-2.5 font-bold tracking-tight" aria-label="DerivSites home">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#123d2e] text-white"><Globe2 className="h-5 w-5" /></span>
            <span className="text-xl">Deriv<span className="text-[#23865c]">Sites</span><span className="text-[#23865c]">.</span></span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 text-sm font-medium text-[#53655c] md:flex">
            <a href="#platforms" className="hover:text-[#123d2e]">Platforms</a>
            <a href="#features" className="hover:text-[#123d2e]">Features</a>
            <a href="#pricing" className="hover:text-[#123d2e]">Pricing</a>
            <Link to="/xml-bots" className="hover:text-[#123d2e]">Bot library</Link>
          </nav>
          <div className="hidden items-center gap-5 md:flex">
            <Link to="/auth" className="text-sm font-semibold text-[#234535] hover:text-[#158554]">Log in</Link>
            <Link to="/auth?mode=signup" className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#123d2e] px-4 text-sm font-semibold text-white hover:bg-[#1d6044]">Get started <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <button type="button" className="rounded-lg border border-[#cfded5] p-2 md:hidden" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="public-mobile-nav" onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
        {menuOpen && <nav id="public-mobile-nav" aria-label="Mobile navigation" className="grid gap-1 border-t border-[#e3ebe6] bg-[#f8faf9] px-5 py-4 text-sm font-medium md:hidden">
          <a href="#platforms" onClick={() => setMenuOpen(false)} className="rounded-md px-3 py-2.5 hover:bg-[#e8f1eb]">Platforms</a>
          <a href="#features" onClick={() => setMenuOpen(false)} className="rounded-md px-3 py-2.5 hover:bg-[#e8f1eb]">Features</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)} className="rounded-md px-3 py-2.5 hover:bg-[#e8f1eb]">Pricing</a>
          <Link to="/xml-bots" onClick={() => setMenuOpen(false)} className="rounded-md px-3 py-2.5 hover:bg-[#e8f1eb]">Bot library</Link>
          <Link to="/auth" onClick={() => setMenuOpen(false)} className="rounded-md px-3 py-2.5 hover:bg-[#e8f1eb]">Log in</Link>
          <Link to="/auth?mode=signup" onClick={() => setMenuOpen(false)} className="mt-1 rounded-lg bg-[#123d2e] px-3 py-3 text-center text-white">Get started</Link>
        </nav>}
      </header>

      <main>
        <section className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24 lg:grid-cols-[1.05fr_.95fr] lg:gap-20 lg:pt-28">
          <div>
            <a href="#pricing" className="inline-flex items-center gap-2 rounded-full border border-[#cce3d3] bg-[#eaf6ed] px-3 py-1.5 text-xs font-semibold text-[#2b6c46]"><span className="rounded-full bg-[#c8eace] px-2 py-0.5 uppercase tracking-wider">Explore</span> Build your trading site <ArrowRight className="h-3.5 w-3.5" /></a>
            <h1 className="mt-7 max-w-[700px] text-[2.75rem] font-semibold leading-[1.04] tracking-[-0.055em] sm:text-[4.5rem]">Deploy trading sites <span className="text-[#278257]">in minutes.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-[#63756a] sm:text-lg">Build white-label Deriv apps, manage bots, and configure trading tools from one workspace.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link to="/auth?mode=signup" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#123d2e] px-6 text-sm font-semibold text-white hover:bg-[#1c6043]">Get started <ArrowRight className="h-4 w-4" /></Link><Link to="/auth" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#cfddd3] bg-white px-6 text-sm font-semibold text-[#244b37] hover:bg-[#f0f7f2]">Log in</Link></div>
            <Link to="/xml-bots" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#368360] hover:underline">Manage XML trading bots <ArrowRight className="h-4 w-4" /></Link>
            <div className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#dfe8e3] pt-6 text-xs font-medium text-[#73877a]">{["White-label templates", "Bot library", "Custom domains", "Trading tools"].map(item => <span key={item} className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[#369365]" />{item}</span>)}</div>
          </div>
          <div className="relative" aria-hidden="true">
            <div className="absolute -inset-5 rounded-[36px] bg-[#d9efe0] blur-3xl opacity-80" />
            <div className="relative overflow-hidden rounded-[22px] border border-[#cddbd1] bg-white p-3 shadow-[0_24px_70px_rgba(20,68,42,.13)] sm:p-4">
              <div className="flex items-center justify-between border-b border-[#e9eeea] px-2 pb-3"><div className="flex gap-1.5"><i className="h-2 w-2 rounded-full bg-[#f2a79e]" /><i className="h-2 w-2 rounded-full bg-[#e9d18d]" /><i className="h-2 w-2 rounded-full bg-[#9bcfa9]" /></div><span className="text-[10px] font-medium text-[#94a69a]">YOUR TRADING WORKSPACE</span><span className="w-10" /></div>
              <div className="grid grid-cols-[84px_1fr] gap-3 pt-4 sm:grid-cols-[110px_1fr]"><div className="space-y-3 rounded-lg bg-[#f4f8f5] p-3"><div className="h-2.5 w-9 rounded bg-[#a9c8b4]" />{["w-full", "w-4/5", "w-3/4", "w-5/6", "w-2/3"].map((width, index) => <div key={index} className={`h-2 rounded bg-[#dce9df] ${width}`} />)}</div><div className="space-y-3"><div className="rounded-xl bg-[#153e30] p-4 text-white sm:p-6"><p className="text-[10px] uppercase tracking-[.14em] text-[#a3ceb3]">Your platform</p><p className="mt-3 text-lg font-semibold sm:text-2xl">Made for your traders.</p><p className="mt-2 text-xs text-[#bdd7c6]">Your brand. Your trading experience.</p><div className="mt-5 h-7 w-24 rounded-md bg-[#6acb89]" /></div><div className="grid grid-cols-3 gap-2">{["Bots", "Markets", "Charts"].map((item, index) => <div key={item} className="rounded-lg border border-[#e5eee7] p-2 sm:p-3"><div className="mb-2 grid h-6 w-6 place-items-center rounded-md bg-[#e9f5eb] text-[#338a58]">{index === 0 ? <Bot className="h-3 w-3" /> : index === 1 ? <Globe2 className="h-3 w-3" /> : <ChartNoAxesCombined className="h-3 w-3" />}</div><span className="text-[9px] font-semibold text-[#677a6b] sm:text-xs">{item}</span></div>)}</div></div></div>
            </div>
          </div>
        </section>

        <section id="platforms" className="scroll-mt-24 border-y border-[#e1ebe4] bg-white py-16 sm:py-24"><div className="mx-auto max-w-[1280px] px-5 sm:px-8"><p className="public-eyebrow">Platforms</p><div className="mt-3 flex flex-wrap items-end justify-between gap-4"><div><h2 className="public-heading">Choose your platform</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-[#728077] sm:text-base">Explore the platforms in your catalogue, then sign in to configure your site.</p></div><Link to="/domains" className="inline-flex items-center gap-2 text-sm font-semibold text-[#278257] hover:underline">Create a site <ArrowRight className="h-4 w-4" /></Link></div>
          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{TEMPLATE_REGISTRY.map(template => <article key={`${template.id}:${template.version}`} className="overflow-hidden rounded-2xl border border-[#dfe9e1] bg-[#fbfdfb] transition-shadow hover:shadow-lg"><div className="flex h-44 items-center justify-center bg-[#e6f2e8] p-5"><div className="w-full max-w-[280px] rounded-xl border border-[#d9e5da] bg-white p-3 shadow-sm"><div className="flex items-center justify-between border-b border-[#edf2ed] pb-2"><span className="h-2 w-16 rounded-full bg-[#9dc8a9]" /><span className="h-5 w-5 rounded-md bg-[#daf0dd]" /></div><div className="mt-3 grid grid-cols-[1fr_2fr] gap-2"><div className="space-y-2 rounded-md bg-[#f4f8f4] p-2"><span className="block h-1.5 w-full rounded bg-[#d6e6d8]" /><span className="block h-1.5 w-3/4 rounded bg-[#d6e6d8]" /><span className="block h-1.5 w-5/6 rounded bg-[#d6e6d8]" /></div><div className="rounded-md bg-[#163f30] p-3"><span className="block h-2 w-2/3 rounded bg-[#8ec79c]" /><span className="mt-3 block h-6 w-14 rounded bg-[#a8e5b4]" /></div></div></div></div><div className="p-5"><span className={`text-[11px] font-bold uppercase tracking-wider ${template.releaseStatus === "approved" ? "text-[#258550]" : "text-amber-700"}`}>{template.releaseStatus === "approved" ? "Available" : "Preview only"}</span><h3 className="mt-2 text-lg font-semibold tracking-tight">{template.name}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-[#718076]">{template.description}</p><div className="mt-5 flex flex-wrap items-center gap-4">{template.previewUrl && <a href={template.previewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#278257] hover:underline">Preview <ExternalLink className="h-3.5 w-3.5" /></a>}{template.releaseStatus === "approved" && <Link to="/domains" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#193f2c] hover:underline">Create a site <ArrowRight className="h-3.5 w-3.5" /></Link>}</div></div></article>)}</div>
        </div></section>

        <section id="pricing" className="mx-auto max-w-[1280px] scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24"><p className="public-eyebrow">Plans</p><h2 className="public-heading mt-3">Choose your plan</h2><p className="mt-3 text-sm leading-6 text-[#728077] sm:text-base">Choose a setup option before configuring your site. Setup payment confirmation requires a separate process.</p><div className="mt-9 grid gap-5 md:grid-cols-2">{[{name:"Partnership monthly",price:"17%",description:"A monthly platform share after the website is ready."},{name:"One-time setup",price:"KES 25,000",description:"A one-time setup plan; payment requires separate confirmation."}].map((plan,index) => <article key={plan.name} className={`rounded-2xl border p-7 ${index === 0 ? "border-[#b7dcc0] bg-[#eaf6ec]" : "border-[#dfe9e1] bg-white"}`}><p className="text-sm font-semibold text-[#328154]">{plan.name}</p><p className="mt-5 text-4xl font-semibold tracking-tight">{plan.price}</p><p className="mt-3 text-sm leading-6 text-[#697b6e]">{plan.description}</p><Link to="/auth?mode=signup" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#123d2e] px-4 py-3 text-sm font-semibold text-white hover:bg-[#1d6044]">Get started <ArrowRight className="h-4 w-4" /></Link></article>)}</div></section>

        <section id="features" className="scroll-mt-24 bg-[#173e30] py-16 text-white sm:py-24"><div className="mx-auto max-w-[1280px] px-5 sm:px-8"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#9acdaa]">How it works</p><h2 className="mt-3 text-3xl font-semibold tracking-[-.035em] sm:text-4xl">From template to live domain</h2><p className="mt-3 max-w-xl text-sm leading-6 text-[#b7d1bf] sm:text-base">A guided path from a platform to a branded trading experience.</p><div className="mt-10 grid gap-7 md:grid-cols-3">{steps.map(step => <div key={step.number} className="border-t border-[#648776] pt-5"><span className="text-sm font-medium text-[#a1c8ab]">{step.number}</span><h3 className="mt-3 text-lg font-semibold">{step.title}</h3><p className="mt-2 text-sm leading-6 text-[#b7d1bf]">{step.description}</p></div>)}</div></div></section>
        <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24"><p className="public-eyebrow">What you get</p><h2 className="public-heading mt-3">Everything to build your trading brand</h2><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{benefits.map(item => <article key={item.title} className="rounded-xl border border-[#e0e9e2] bg-white p-6"><div className="grid h-10 w-10 place-items-center rounded-xl bg-[#e8f4ea] text-[#238657]"><item.icon className="h-5 w-5" /></div><h3 className="mt-5 font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-[#78867c]">{item.description}</p></article>)}</div></section>
        <section className="mx-auto max-w-[1280px] px-5 pb-16 sm:px-8 sm:pb-24"><div className="flex flex-col items-start justify-between gap-6 rounded-[24px] bg-[#dfefe2] p-8 sm:p-12 md:flex-row md:items-end"><div><p className="public-eyebrow">Ready to launch?</p><h2 className="public-heading mt-3">Make your trading site yours.</h2><p className="mt-3 max-w-xl text-sm leading-6 text-[#65796a]">Create an account, choose a platform and configure your brand.</p></div><Link to="/auth?mode=signup" className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#123d2e] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1d6044]">Get started <ArrowDownRight className="h-4 w-4" /></Link></div></section>
      </main>
      <footer className="border-t border-[#dce7df] bg-white"><div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-4 px-5 py-7 text-xs text-[#718276] sm:flex-row sm:px-8"><span>© {new Date().getFullYear()} DerivSites. Trading involves risk.</span><div className="flex gap-5"><Link to="/support" className="hover:text-[#278257]">Support</Link><a href="#platforms" className="hover:text-[#278257]">Platforms</a><Link to="/auth" className="hover:text-[#278257]">Log in</Link></div></div></footer>
    </div>
  );
};

export default PublicHome;
