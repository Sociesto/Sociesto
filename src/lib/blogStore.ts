import Content from "../content.js";

/** All posts from static content. */
export function getAllPosts() {
  return Content.POSTS;
}

/** Looks up a post (static/featured/popular) by its slug. */
export function getPostBySlug(slug: string) {
  const allTitles = [Content.FEATURED.title, ...Content.POSTS.map((p: any) => p.title), ...Object.keys(Content.BLOG_LOOKUP)];
  const uniqueTitles = Array.from(new Set(allTitles));
  const title = uniqueTitles.find((t) => Content.slugify(t) === slug);
  if (!title) return null;
  const entry = (Content.BLOG_LOOKUP as any)[title];
  return { title, ...entry };
}

export default { getAllPosts, getPostBySlug };
