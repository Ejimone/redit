"use client";
import React from "react";
import { Medal } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface AwardButtonProps {
  postId: string;
  className?: string;
}

export const AwardButton = ({ postId, className }: AwardButtonProps) => {
  return (
    <button
      className={cn(
        "p-2 hover:bg-accent rounded-full transition-colors text-muted-foreground",
        className
      )}
      aria-label="Award"
    >
      <Medal size={20} weight="bold" />
    </button>
  );
};
