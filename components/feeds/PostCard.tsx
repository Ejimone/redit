"use client";
import React from "react";
import Link from "next/link";
import {useSession} from "next-auth/react";
import VoteButtons from "../VoteButtons";
import {cn, formatRelativeTime} from "@/lib/utils";
import {PostHeader} from "./PostHeader";
import {CommentButton} from "./actions/CommentButton";
import {ShareButton} from "./actions/ShareButton";
import {AwardButton} from "./actions/AwardButton";

interface PostCardProps {
    post: any;
}


export function HydratedPostCard({post}: { post: any }) {
    const [postDetails, setPostDetails] = React.useState(null);

    React.useEffect(() => {
        if (!post?.id) return;

        async function fetchPostDetails() {
            try {
                const response = await fetch("/api/post/" + post.id);
                if (response.ok) {
                    const data = await response.json();
                    setPostDetails(data);
                }
            } catch (error) {
                console.error("Failed to fetch post details:", error);
            }
        }

        fetchPostDetails();
    }, [post?.id]);

    return <PostCard post={postDetails ?? post}/>;
}

const PostCard = ({post}: PostCardProps) => {
    const {data: session} = useSession();
    const isAuthenticated = !!session;

    if (!post) return null;

    const subreddit = post.subreddit || post.community;
    const timestamp = post.created_utc || (post.createdAt ? new Date(post.createdAt).getTime() / 1000 : 0);
    const timeSince = formatRelativeTime(timestamp);

    const title = post.title;
    const image = post.thumbnail && post.thumbnail !== "self" && post.thumbnail !== "default"
        ? post.thumbnail
        : post.image?.url;
    const numComments = post.num_comments ?? 0;
    const score = post.score ?? (post.upvotes || 0) - (post.downvotes || 0);

    return (
        <div
            className="group flex flex-col bg-card hover:bg-accent/5 border border-border rounded-2xl transition-all duration-200 overflow-hidden mb-4 max-w-[640px] w-full mx-auto">
            <PostHeader
                subreddit={{
                    name: subreddit?.display_name || subreddit?.name || "unknown",
                    slug: subreddit?.slug || subreddit?.display_name || subreddit?.name || "unknown",
                    icon_img: subreddit?.icon_img
                }}
                timeSince={timeSince}
            />

            {/* Title */}
            <div className="px-4 pb-2">
                <Link href={`/post/${post.id}`}>
                    <h2 className="text-lg font-bold leading-tight group-hover:text-primary transition-colors">
                        {title}
                    </h2>
                </Link>
            </div>

            {/* Media/Image */}
            {image && (
                <div className="px-3 pb-2">
                    <Link href={`/post/${post.id}`} className="block overflow-hidden rounded-xl bg-black/5">
                        <img
                            src={image}
                            alt={title}
                            className="w-full h-auto max-h-[512px] object-contain transition-transform duration-500 hover:scale-[1.005]"
                        />
                    </Link>
                </div>
            )}

            {/* Footer */}
            <div className="flex items-center gap-2 px-4 py-2 sm:gap-3">
                <VoteButtons
                    entityId={Number(post.id)}
                    entityType="post"
                    initialScore={score}
                    isAuthenticated={isAuthenticated}
                />

                <CommentButton postId={post.id} count={numComments}/>

                <div className="flex-1"/>

                <AwardButton postId={post.id}/>
                <ShareButton postId={post.id}/>
            </div>
        </div>
    );
};

export default PostCard;
