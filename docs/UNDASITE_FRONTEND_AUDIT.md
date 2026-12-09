# Frontend reference audit and implementation status

This document describes the initial pass toward the Undasite reference. It is not a claim of visual or functional parity.

## Reference access

The public homepage, login, signup and password-recovery content were accessible. The dashboard and bot-library routes inspected redirected to login. During the initial pass no screenshots or interactive browser session were available. The user subsequently supplied desktop screenshots, described below, but authenticated interactions could not be inspected. Text extraction alone does not establish the reference's exact colors, spacing, images, responsive behavior, or interactions. A browser-based comparison and authorized reference access are needed before claiming parity.

## Repository findings

- The Site Manager is a React/Vite application using Supabase authentication and protected routes. It contains site onboarding, dashboard, domains, XML bot management, API platforms, settings, support, administration, site configuration, and publishing flows.
- The existing Supabase functions include payments, domains, Deriv authorization, GitHub publishing and Netlify provisioning. Their existence does not prove they are configured or working in a particular deployment.
- The local template registry contains an approved Deriv Bot runtime and a Kiptoo Trades draft. The latter has a public preview but is not integrated as a customer-deployable runtime. The existing provisioner uses the existing runtime; no additional template source or deployer was supplied.
- The authenticated manager originally used mismatched dark surfaces and light foreground tokens, and its mobile navigation lacked API Platforms. The sidebar also had an inactive theme control.
- The public reference advertises additional templates and its own commercial plans; neither should be presented as available through this repository without corresponding assets, entitlement and payment support.

## Changes in this pass

- Added a public, responsive landing page with a marketplace-style catalogue sourced from the existing template registry and prices already represented in the manager. The Kiptoo preview remains explicitly preview-only.
- Preserved the existing signed-in root page and all existing manager routes. Added public login, signup and forgot-password aliases, kept `/auth`, and return users to the protected destination after password sign-in.
- Added the missing API Platforms link to mobile navigation, removed the inactive theme control, and applied an initial light/green palette to the manager shell and authentication page.
- Preserved the existing authentication, site setup, database, payment and publishing logic. No additional runtime or third-party repository was connected or deployed as part of this pass.

## Verification and limitations

- The manager production build, TypeScript check, lint (with existing fast-refresh warnings), registry tests and `git diff --check` passed.
- A simulated DOM smoke test covered the public landing, the preview-only catalogue link, mobile menu interaction, signup navigation, and preservation of the protected redirect destination. This is not a real browser or a responsive visual test.
- A real reference screenshot comparison, real Supabase authentication and reset email, payment, domain, publishing, trading and end-to-end tests were not performed. The local checkout did not provide configured Supabase environment values or a browser executable.
- The authenticated reference dashboard, marketplace, builder and settings remain unverified. Existing manager pages have not been individually redesigned to match them, and the trading runtime was not modified. More work and access are required to complete the requested whole-application replication.
- Google OAuth still uses the existing root callback; unlike password sign-in, the originally requested protected destination is not retained through the external provider redirect.

## Screenshot-informed workspace pass

The user provided desktop screenshots of the authenticated reference. They show a dark workspace with a persistent left sidebar, compact top navigation, violet active states, dark cards, a registered-apps empty state and a template-builder catalogue. The manager shell, registered-sites page and a new `/builder` catalogue now follow those visible cues, using this project's actual routes and registry. Settings, domains and XML-bot management keep their existing functionality within the updated shell.

The reference images also show payouts, earnings, commissions, Telegram signals, bot extraction, a bot store, and multiple third-party templates. Screenshots do not establish their underlying services or sources, nor whether existing backend pieces support equivalent flows. They have not been presented as functioning features in this manager; in particular, no payout balances, signals, templates or payment methods have been fabricated. The builder's artwork is illustrative, not a real template screenshot. Kiptoo remains an external preview only. Some existing setup screens retain their light styling to preserve readable, functioning forms; the whole product is not yet visually identical to the reference.

Tests for this pass include an authenticated simulated DOM test with mock Supabase responses for builder rendering, preview-only restrictions, the mobile navigation sheet and dashboard routing. It does not test actual sign-in or backend integrations, real browsers, viewports, deployment, payments, or trading. Real visual and end-to-end verification remains required.
