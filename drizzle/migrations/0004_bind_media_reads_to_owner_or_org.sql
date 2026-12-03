DROP POLICY IF EXISTS "Org logos public read" ON storage.objects;
DROP POLICY IF EXISTS "Org members can view media" ON storage.objects;

CREATE POLICY "Org members can view media"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'media'
  AND (
    owner_id = (SELECT auth.uid()::text)
    OR public.is_super_admin((SELECT auth.uid()))
    OR (
      (storage.foldername(name))[1] = 'interviews'
      AND EXISTS (
        SELECT 1 FROM public.sessions s
        WHERE s.id::text = (storage.foldername(objects.name))[2]
          AND public.is_org_member((SELECT auth.uid()), s.organization_id)
      )
    )
    OR (
      (storage.foldername(name))[1] = 'org-logos'
      AND EXISTS (
        SELECT 1 FROM public.organizations o
        WHERE o.id::text = (storage.foldername(objects.name))[2]
          AND public.is_org_member((SELECT auth.uid()), o.id)
      )
    )
  )
);