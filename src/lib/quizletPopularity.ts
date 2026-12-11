export interface QuizletPopularityEntry {
  id: string;
  title: string;
  attempt_count: number;
  created_at: string;
}

export type QuizletSortMode = "popular" | "newest" | "title";

export function sortQuizlets<T extends QuizletPopularityEntry>(
  quizlets: T[],
  mode: QuizletSortMode,
): T[] {
  return [...quizlets].sort((a, b) => {
    if (mode === "popular") {
      return b.attempt_count - a.attempt_count
        || Date.parse(b.created_at) - Date.parse(a.created_at)
        || a.title.localeCompare(b.title);
    }

    if (mode === "newest") {
      return Date.parse(b.created_at) - Date.parse(a.created_at)
        || b.attempt_count - a.attempt_count
        || a.title.localeCompare(b.title);
    }

    return a.title.localeCompare(b.title)
      || b.attempt_count - a.attempt_count
      || Date.parse(b.created_at) - Date.parse(a.created_at);
  });
}