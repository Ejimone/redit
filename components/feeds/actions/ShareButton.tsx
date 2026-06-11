"use client";
import React from "react";
import { ShareFat } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface ShareButtonProps {
  postId: string;
  className?: string;
}

export const ShareButton = ({ postId, className }: ShareButtonProps) => {
  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Check out this post",
          url: `${window.location.origin}/post/${postId}`,
        });
      } else {
        await navigator.clipboard.writeText(`${window.location.origin}/post/${postId}`);
        alert("Link copied to clipboard!");
      }
    } catch (error) {
      console.error("Error sharing:", error);
    }
  };

  return (
    <button
      onClick={handleShare}
      className={cn(
        "p-2 hover:bg-accent rounded-full transition-colors text-muted-foreground",
        className
      )}
      aria-label="Share"
    >
      <ShareFat size={20} weight="bold" />
    </button>
  );
};
