# Kiptoo Trades template preview

The template chooser lists Kiptoo Trades and links to the existing public Dylan Trades deployment at `https://kiptootrades.vercel.app/`. This is a **preview only**, not a tenant deployment or an iframe. Opening it does not create a customer site or change the Vercel project.

The existing provisioning function builds `new-user-interface-main` regardless of the selected template. The live Kiptoo Trades deployment was created via Vercel CLI/redeployment and its current source was not identified from the Vercel project metadata. The similarly named GitHub repository was not verified as the exact source of the current deployment. For that reason the catalogue entry is a draft and cannot be selected or published; it is not seeded as an approved database template.

To make it deployable, first identify and review the exact source and its licence; adapt its authentication, per-site runtime configuration, branding, assets, and callback routes to the Site Manager's security and tenancy contracts; add an isolated build/provisioning path for it; register an approved version in the database; and run an end-to-end staging deployment with separate tenant settings. Never point customer domains or OAuth flows at the existing live Kiptoo Trades deployment as a shortcut.

Run the registry checks with:

```sh
node --test packages/template-registry/test/registry.test.cjs
```
