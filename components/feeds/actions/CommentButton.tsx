"use client";
import React from "react";
import Link from "next/link";
import { ChatCircle } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface CommentButtonProps {
  postId: string;
  count: number;
  className?: string;
}

export const CommentButton = ({ postId, count, className }: CommentButtonProps) => {
  return (
    <Link
      href={`/post/${postId}#comments`}
      className={cn(
        "flex items-center gap-2 px-4 h-10 bg-accent/50 hover:bg-accent rounded-full transition-colors text-sm font-bold",
        className
      )}
    >
      <ChatCircle size={20} weight="bold" />
      <span>{count}</span>
    </Link>
  );
};
