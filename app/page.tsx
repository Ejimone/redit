import PostCard from "@/components/feeds/PostCard";
import { fetchCollection } from "@/lib/strapi";

export default async function Home() {
  let posts: any[] = [];
  try {
    posts = await fetchCollection<any>("/posts");
  } catch (error) {
    console.error("Failed to fetch posts:", error);
  }

  return (
    <main className="max-w-[640px] mx-auto py-8 px-4">
      {posts.length > 0 ? (
        <div className="flex flex-col gap-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-card rounded-2xl border border-border">
          <p className="text-muted-foreground">No posts found or could not connect to backend.</p>
        </div>
      )}
    </main>
  );
}
