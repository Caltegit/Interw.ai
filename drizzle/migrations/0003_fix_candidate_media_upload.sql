CREATE OR REPLACE FUNCTION public.candidate_media_session_open(_session_id text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.sessions s
    WHERE s.id::text = _session_id
      AND s.status IN ('pending', 'video_viewed', 'in_progress')
  )
$$;

REVOKE ALL ON FUNCTION public.candidate_media_session_open(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.candidate_media_session_open(text) TO anon, authenticated, service_role;

DROP POLICY IF EXISTS "Anon can upload media" ON storage.objects;
CREATE POLICY "Anon can upload media" ON storage.objects
FOR INSERT TO anon
WITH CHECK (
  bucket_id = 'media'
  AND (storage.foldername(name))[1] = 'interviews'
  AND public.candidate_media_session_open((storage.foldername(name))[2])
);

DROP POLICY IF EXISTS "Anon can view interview media" ON storage.objects;
CREATE POLICY "Anon can view interview media" ON storage.objects
FOR SELECT TO anon
USING (
  bucket_id = 'media'
  AND (storage.foldername(name))[1] = 'interviews'
  AND public.candidate_media_session_open((storage.foldername(name))[2])
);

DROP POLICY IF EXISTS "Anon can update interview media" ON storage.objects;
CREATE POLICY "Anon can update interview media" ON storage.objects
FOR UPDATE TO anon
USING (
  bucket_id = 'media'
  AND (storage.foldername(name))[1] = 'interviews'
  AND public.candidate_media_session_open((storage.foldername(name))[2])
)
WITH CHECK (
  bucket_id = 'media'
  AND (storage.foldername(name))[1] = 'interviews'
  AND public.candidate_media_session_open((storage.foldername(name))[2])
);