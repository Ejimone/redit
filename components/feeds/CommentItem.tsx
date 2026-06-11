"use client";
import React from "react";
import { useSession } from "next-auth/react";
import VoteButtons from "../VoteButtons";
import { formatRelativeTime } from "@/lib/utils";

interface CommentItemProps {
  comment: {
    id: string;
    content: string;
    author: {
      name: string;
      icon_img?: string;
    };
    created_utc: number;
    upvotes?: number;
    downvotes?: number;
  };
}

export const CommentItem = ({ comment }: CommentItemProps) => {
  const { data: session } = useSession();
  const isAuthenticated = !!session;
  
  const score = (comment.upvotes || 0) - (comment.downvotes || 0);
  const timeSince = formatRelativeTime(comment.created_utc);

  return (
    <div className="flex flex-col gap-2 py-3 border-l-2 border-border ml-2 pl-4">
      <div className="flex items-center gap-2">
        <img
          src={comment.author.icon_img || "/placeholder-icon.png"}
          alt={comment.author.name}
          className="w-5 h-5 rounded-full object-cover bg-muted"
        />
        <div className="flex items-center gap-1 text-xs">
          <span className="font-bold">u/{comment.author.name}</span>
          <span className="text-muted-foreground">•</span>
          <span className="text-muted-foreground">{timeSince}</span>
        </div>
      </div>
      
      <div className="text-sm">
        {comment.content}
      </div>

      <div className="flex items-center gap-2">
        <VoteButtons
          entityId={Number(comment.id)}
          entityType="comment"
          initialScore={score}
          isAuthenticated={isAuthenticated}
        />
        {/* You could add a Reply button here */}
      </div>
    </div>
  );
};
