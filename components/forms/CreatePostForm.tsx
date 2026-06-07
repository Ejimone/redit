"use client";

import { CommentSectionProps } from "../feeds/CommentSection";
import { HydratedPostCard } from "../feeds/PostCard";

export default function CreatePostForm({ comments }: CommentSectionProps) {
  return (
    <div className="create-post-form">
      <h2>Create a new post</h2>
      <form className="create-post-form-form">
        <input
          type="text"
          placeholder="Title"
          className="create-post-form-title"
        />
        <textarea
          placeholder="Text (optional)"
          className="create-post-form-text"
        ></textarea>
        <button type="submit" className="create-post-form-submit">
          Submit
        </button>
      </form>
      {/* Render the post card for the post that was just created */}
      {comments && comments.length > 0 && (
        <div className="create-post-form-post-card">
          <HydratedPostCard
            {...(comments[0] as unknown as Parameters<
              typeof HydratedPostCard
            >[0])}
          />
        </div>
      )}
    </div>
  );
}

export function HydratedCreatePostForm({ comments }: CommentSectionProps) {
  return <CreatePostForm comments={comments} />;
}
