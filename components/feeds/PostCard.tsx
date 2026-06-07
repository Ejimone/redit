"use client";
// reddit post card component, used in the feed and in the subreddit page, also used in the post page for the post details, should be a link to the post page, should show the post title, the subreddit name, the author, the number of comments, the time since posted, and the post thumbnail if it exists
import React from "react";
import Link from "next/link";

interface PostCardProps {
  post: any;
  id: string;
  title: string;
  subreddit: string;
  author: string;
  num_comments: number;
  created_utc: number;
  thumbnail: string;
  upvotes: number;
  downvotes: number;
  comments: any[];
}

// hydration for the post card, we need to fetch the post details on the client side because the post data is not available on the server side, we can use the post id to fetch the post details from the api route, and then we can use the post details to render the post card, we can also use the post details to render the post page when the user clicks on the post card
export function HydratedPostCard({ post }: PostCardProps) {
  const [postDetails, setPostDetails] = React.useState(null);

  React.useEffect(() => {
    async function fetchPostDetails() {
      const response = await fetch("/api/post/" + post.id);
      const data = await response.json();
      setPostDetails(data);
    }
    fetchPostDetails();
  }, [post.id]);

  return <PostCard post={postDetails ?? post} />;
}

const PostCard = ({ post }: { post: any }) => {
  return (
    <Link href={"/post/" + post.id}>
      <div className="post-card">
        <div className="post-card-header">
          <div className="post-card-header-left">
            <img
              src={post.subreddit.icon_img}
              alt={post.subreddit.display_name}
              className="post-card-header-icon"
            />
            <div className="post-card-header-info">
              <div className="post-card-header-subreddit">
                {post.subreddit.display_name}
              </div>
              <div className="post-card-header-author">
                Posted by u/{post.author}
              </div>
            </div>
          </div>
          <div className="post-card-header-right">
            <div className="post-card-header-time">
              {new Date(post.created_utc * 1000).toLocaleString()}
            </div>
          </div>
        </div>
        <div className="post-card-body">
          <h2 className="post-card-title">{post.title}</h2>
          {post.thumbnail && post.thumbnail !== "self" && (
            <img
              src={post.thumbnail}
              alt={post.title}
              className="post-card-thumbnail"
            />
          )}
        </div>
        <div className="post-card-footer">
          <div className="post-card-comments">{post.num_comments} comments</div>
        </div>
      </div>
    </Link>
  );
};

export default PostCard;
