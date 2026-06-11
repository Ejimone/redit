"use client";

import { voteComment, votePost } from "../lib/actions";
import { CaretDown, CaretUp } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { startTransition, useOptimistic } from "react";
import { cn } from "@/lib/utils";

type VoteButtonsProps = {
    entityId: number;
    entityType: "post" | "comment";
    initialScore: number;
    isAuthenticated: boolean;
    label?: string;
};

function formatScore(n: number): string {
    const a = Math.abs(n);
    if (a >= 1000) {
        return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
    }
    return String(n);
}

export default function VoteButtons({
                                        entityId,
                                        entityType,
                                        initialScore,
                                        isAuthenticated,
                                        label = "votes",
                                    }: VoteButtonsProps) {
    const router = useRouter();
    const [optimisticScore, applyVote] = useOptimistic(
        initialScore,
        (current, value: number) => current + value,
    );

    const handleVote = (value: number) => {
        if (!isAuthenticated) {
            const callbackPath = `${window.location.pathname}${window.location.search}`;
            router.push(`/login?callbackUrl=${encodeURIComponent(callbackPath)}`);
            return;
        }

        startTransition(async () => {
            applyVote(value);

            try {
                if (entityType === "post") {
                    await votePost(entityId, value);
                } else {
                    await voteComment(entityId, value);
                }
            } catch {
                applyVote(-value);
            }
        });
    };

    return (
        <div className={cn(
            "inline-flex items-center gap-1 rounded-full bg-accent/50 p-1 text-sm font-bold",
            "sm:gap-2 sm:p-1.5"
        )}>
            <button
                type="button"
                className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-[#ff4500] active:scale-95 sm:h-9 sm:w-9"
                onClick={() => handleVote(1)}
                aria-label="Upvote"
            >
                <CaretUp className="size-5 sm:size-6" weight="bold" />
            </button>
            <span className="min-w-[1.5rem] text-center text-foreground tabular-nums sm:min-w-[2rem]">
                {formatScore(optimisticScore)}
            </span>
            <button
                type="button"
                className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-[#7193ff] active:scale-95 sm:h-9 sm:w-9"
                onClick={() => handleVote(-1)}
                aria-label="Downvote"
            >
                <CaretDown className="size-5 sm:size-6" weight="bold" />
            </button>
        </div>
    );
}