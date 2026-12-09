-- Allow a site to be configured before it enters the deployment lifecycle.
-- Existing pending/active/suspended/deleted sites retain their current status.
ALTER TABLE public.sites DROP CONSTRAINT IF EXISTS sites_status_check;
ALTER TABLE public.sites ADD CONSTRAINT sites_status_check
  CHECK (status IN ('draft', 'pending', 'active', 'suspended', 'deleted'));
