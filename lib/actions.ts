"use server";
import { isAuthenticated } from "@/app/api/auth/middleware";
import { redirect } from "next/navigation";

export async function handleUpvote(postId: string) {
  const { upvoted, upvoteCount } = await fetch(
    "/api/post/" + postId + "/upvote-status",
  ).then((res) => res.json());

  const { voted, voteCount } = await fetch(
    "/api/post/" + postId + "/vote-status",
  ).then((res) => res.json());
  const auth = await isAuthenticated(undefined as any);
  if (!auth) {
    redirect("/login");
    return;
  }
  // Handle the upvote logic here, e.g., update the database, etc.
  if (upvoted) {
    // If the post is already upvoted, we want to remove the upvote
    await fetch("/api/post/" + postId + "/upvote", {
      method: "DELETE",
    });
  } else {
    // If the post is not upvoted, we want to add the upvote
    await fetch("/api/post/" + postId + "/upvote", {
      method: "POST",
    });
  }
}
