import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'bun:test';

const migration = readFileSync(
  join(import.meta.dir, '../drizzle/migrations/0008_secure_form_upload_ownership.sql'),
  'utf8',
);

test('form uploads are limited to authenticated owners', () => {
  expect(migration).toContain('DROP POLICY IF EXISTS "Anyone can upload form files"');
  expect(migration).toMatch(/FOR INSERT\s+TO authenticated/i);
  expect(migration).toContain("bucket_id = 'form-uploads'");
  expect(migration).toMatch(/owner_id\s*=\s*\(select auth\.uid\(\)::text\)/i);
});