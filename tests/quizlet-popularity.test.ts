import { expect, test } from "bun:test";
import { sortQuizlets } from "../src/lib/quizletPopularity";

const quizzes = [
  { id: "gst111-a", title: "GST111 Mock", attempt_count: 802, created_at: "2026-02-01T00:00:00Z" },
  { id: "gst112", title: "GST112 Mock", attempt_count: 1254, created_at: "2026-01-01T00:00:00Z" },
  { id: "gst111-b", title: "GST111 Use of English", attempt_count: 685, created_at: "2026-03-01T00:00:00Z" },
];

test("most-attempted quiz sorting uses the live attempt totals", () => {
  expect(sortQuizlets(quizzes, "popular").map(({ id }) => id)).toEqual([
    "gst112",
    "gst111-a",
    "gst111-b",
  ]);
});

test("newest and title sorting remain available", () => {
  expect(sortQuizlets(quizzes, "newest").map(({ id }) => id)).toEqual([
    "gst111-b",
    "gst111-a",
    "gst112",
  ]);
  expect(sortQuizlets(quizzes, "title").map(({ id }) => id)).toEqual([
    "gst111-a",
    "gst111-b",
    "gst112",
  ]);
});