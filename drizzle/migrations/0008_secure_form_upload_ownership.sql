DROP POLICY IF EXISTS "Anyone can upload form files" ON storage.objects;

CREATE POLICY "Authenticated users can upload own form files"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'form-uploads'
  AND owner_id = (select auth.uid()::text)
);