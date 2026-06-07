"use client";
import React from "react";
import { isAuthenticated } from "@/app/api/auth/middleware";

import PostCard from "./PostCard";

interface Comment {
  id: string;
  author: {
    name: string;
    icon_img?: string;
  };
  created_utc: number;
  upvotes?: number;
  [key: string]: any;
}

export interface CommentSectionProps {
  comments: Comment[];
  title?: string;
  subreddit?: string;
  author?: string;
  num_comments?: number;
  created_utc?: number;
  thumbnail?: string;
  upvotes?: number;
  downvotes?: number;
}

export function CommentSection({ comments }: CommentSectionProps) {
  const [commentDetails, setCommentDetails] = React.useState<Comment | null>(
    null,
  );
  const [auth, setAuth] = React.useState<boolean | null>(null);

  React.useEffect(() => {
    async function fetchCommentDetails() {
      if (!comments || comments.length === 0) return;
      const response = await fetch("/api/comments/" + comments[0].id);
      const data = await response.json();
      setCommentDetails(data);
    }
    fetchCommentDetails();
  }, [comments]);

  React.useEffect(() => {
    isAuthenticated(undefined as any).then((a) => setAuth(!!a));
  }, []);

  return (
    <div className="comment-section">
      {commentDetails ? (
        <div className="comment-section-header">
          <div className="comment-section-header-left">
            <img
              src={commentDetails.author.icon_img}
              alt={commentDetails.author.name}
              className="comment-section-header-icon"
            />
            <div className="comment-section-header-info">
              <div className="comment-section-header-author">
                u/{commentDetails.author.name}
              </div>
              <div className="comment-section-header-time">
                {new Date(commentDetails.created_utc * 1000).toLocaleString()}
              </div>
            </div>
          </div>
          <div className="comment-section-header-right">
            <div className="comment-section-header-upvotes">
              {commentDetails.upvotes ?? 0} upvotes
            </div>
          </div>
        </div>
      ) : (
        <div>Loading comments...</div>
      )}

      {/* Render PostCard for the post related to this comment if available */}
      {commentDetails && <PostCard post={commentDetails} />}
    </div>
  );
}

export function HydratedCommentSection({ comments }: CommentSectionProps) {
  const [commentDetails, setCommentDetails] = React.useState<Comment | null>(
    null,
  );

  React.useEffect(() => {
    async function fetchCommentDetails() {
      if (!comments || comments.length === 0) return;
      const response = await fetch("/api/comments/" + comments[0].id);
      const data = await response.json();
      setCommentDetails(data);
    }
    fetchCommentDetails();
  }, [comments]);

  return (
    <CommentSection comments={commentDetails ? [commentDetails] : comments} />
  );
}

export default CommentSection;
