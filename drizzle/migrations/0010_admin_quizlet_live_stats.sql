CREATE OR REPLACE FUNCTION public.get_admin_quizlet_attempt_stats()
RETURNS TABLE (
  quizlet_id uuid,
  title text,
  is_published boolean,
  total_attempts bigint,
  attempts_7d bigint,
  attempts_30d bigint,
  average_accuracy numeric,
  latest_attempt_at timestamptz
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
  SELECT
    q.id AS quizlet_id,
    q.title,
    q.is_published,
    COUNT(a.id) AS total_attempts,
    COUNT(a.id) FILTER (WHERE a.created_at >= now() - interval '7 days') AS attempts_7d,
    COUNT(a.id) FILTER (WHERE a.created_at >= now() - interval '30 days') AS attempts_30d,
    ROUND(AVG(a.accuracy)::numeric, 1) AS average_accuracy,
    MAX(a.created_at) AS latest_attempt_at
  FROM public.quizlets AS q
  LEFT JOIN public.quiz_attempts AS a ON a.quizlet_id = q.id
  WHERE public.is_admin((SELECT auth.uid()))
  GROUP BY q.id, q.title, q.is_published
  ORDER BY COUNT(a.id) DESC, q.title ASC;
$function$;
REVOKE ALL ON FUNCTION public.get_admin_quizlet_attempt_stats() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_admin_quizlet_attempt_stats() TO authenticated;
ALTER PUBLICATION supabase_realtime ADD TABLE public.quiz_attempts;