import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

export async function getPostsNewestFirst(): Promise<Post[]> {
  const posts = await getCollection("blog");
  return posts.sort((a, b) => +b.data.publishedDate - +a.data.publishedDate);
}

export const formatDate = (date: Date) =>
  date.toISOString().slice(0, 10).replaceAll("-", ".");

export const postLang = (text: string) => (/[가-힣]/.test(text) ? "ko" : "en");
