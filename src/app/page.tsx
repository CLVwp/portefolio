import { POSTS } from "@/lib/posts";
import Home from "./home";

export default function Page() {
  const latest = POSTS.slice(0, 3).map(({ slug, title, date, readTime }) => ({
    slug,
    title,
    date,
    readTime,
  }));
  return <Home posts={latest} />;
}
