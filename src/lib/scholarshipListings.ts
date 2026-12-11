export interface ScholarshipAvailability {
  deadline: string;
  application_url: string | null;
  is_active?: boolean | null;
}

export function isValidApplicationUrl(value: string | null | undefined): value is string {
  if (!value) return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

export function isCurrentScholarship(
  scholarship: ScholarshipAvailability,
  today: string,
): boolean {
  return scholarship.is_active !== false
    && Boolean(scholarship.deadline)
    && scholarship.deadline >= today
    && isValidApplicationUrl(scholarship.application_url);
}