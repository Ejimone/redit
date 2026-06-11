"use client";
import React from "react";
import Link from "next/link";
import { DotsThree } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface PostHeaderProps {
  subreddit: {
    name: string;
    slug: string;
    icon_img?: string;
  };
  timeSince: string;
  className?: string;
}

export const PostHeader = ({ subreddit, timeSince, className }: PostHeaderProps) => {
  const subredditName = subreddit.name || "unknown";
  const subredditIcon = subreddit.icon_img || "/placeholder-icon.png";
  const subredditSlug = subreddit.slug || subredditName;

  return (
    <div className={cn("flex items-center justify-between px-4 py-2", className)}>
      <div className="flex items-center gap-2">
        <img
          src={subredditIcon}
          alt={subredditName}
          className="w-6 h-6 rounded-full object-cover bg-muted"
        />
        <div className="flex items-center gap-1 text-xs">
          <Link href={`/r/${subredditSlug}`} className="font-bold hover:underline">
            r/{subredditName}
          </Link>
          <span className="text-muted-foreground">•</span>
          <span className="text-muted-foreground">{timeSince}</span>
        </div>
      </div>
      <button 
        className="p-1 hover:bg-accent rounded-full text-muted-foreground transition-colors" 
        aria-label="More options"
      >
        <DotsThree size={20} weight="bold" />
      </button>
    </div>
  );
};
