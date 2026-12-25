-- Raw complaints: owner and staff only. The public board reads through a function that hides sender IDs.
DROP POLICY IF EXISTS "Public non-anonymous complaints viewable" ON public.complaints;

CREATE OR REPLACE FUNCTION public.list_complaints()
RETURNS TABLE (id uuid, user_id uuid, title text, description text, category text, priority text, status text,
  resolution text, is_anonymous boolean, upvotes integer, assigned_to text, created_at timestamptz, updated_at timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT c.id, CASE WHEN c.user_id = auth.uid() OR is_moderator_or_admin(auth.uid()) THEN c.user_id END,
    c.title, c.description, c.category, c.priority, c.status, c.resolution, c.is_anonymous, c.upvotes,
    c.assigned_to, c.created_at, c.updated_at
  FROM complaints c
  WHERE c.is_anonymous IS NOT TRUE OR c.user_id = auth.uid() OR is_moderator_or_admin(auth.uid())
  ORDER BY c.created_at DESC
$$;
GRANT EXECUTE ON FUNCTION public.list_complaints() TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.can_view_complaint(_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM complaints c WHERE c.id = _id
    AND (c.is_anonymous IS NOT TRUE OR c.user_id = auth.uid() OR is_moderator_or_admin(auth.uid())))
$$;
GRANT EXECUTE ON FUNCTION public.can_view_complaint(uuid) TO anon, authenticated;

DROP POLICY IF EXISTS "Comments viewable on non-anonymous complaints" ON public.complaint_comments;
CREATE POLICY "Comments viewable on visible complaints" ON public.complaint_comments
  FOR SELECT USING (public.can_view_complaint(complaint_id));

-- Officer roles: one holder per office, assigned by admins. They grant no extra data access yet.
CREATE TABLE public.officer_roles (
  office text PRIMARY KEY CHECK (office IN ('president', 'general_secretary', 'house_secretary')),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  assigned_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.officer_roles ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.officer_roles TO authenticated;
CREATE POLICY "Holders and admins can view offices" ON public.officer_roles FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.get_user_role(auth.uid()) = 'admin');
CREATE POLICY "Admins manage offices" ON public.officer_roles FOR ALL TO authenticated
  USING (public.get_user_role(auth.uid()) = 'admin') WITH CHECK (public.get_user_role(auth.uid()) = 'admin');
