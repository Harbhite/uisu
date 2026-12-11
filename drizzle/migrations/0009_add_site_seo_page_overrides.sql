ALTER TABLE public.site_seo_settings
ADD COLUMN page_overrides jsonb NOT NULL DEFAULT '{}'::jsonb;