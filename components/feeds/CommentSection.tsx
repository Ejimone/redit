"use client";
import React from "react";
import { CommentItem } from "./CommentItem";

interface Comment {
  id: string;
  content: string;
  author: {
    name: string;
    icon_img?: string;
  };
  created_utc: number;
  upvotes?: number;
  downvotes?: number;
}

export interface CommentSectionProps {
  comments: Comment[];
}

export function CommentSection({ comments }: CommentSectionProps) {
  if (!comments || comments.length === 0) {
    return (
      <div className="py-8 text-center text-muted-foreground">
        No comments yet.
      </div>
    );
  }

  return (
    <div className="flex flex-col divide-y divide-border">
      {comments.map((comment) => (
        <CommentItem key={comment.id} comment={comment} />
      ))}
    </div>
  );
}

export default CommentSection;
