import { useState, useEffect } from "react";
import { isAuthenticated } from "@/app/api/auth/middleware";
import { redirect } from "next/navigation";

const UpVote = ({ postId }: { postId: string }) => {
  const [upvoted, setUpvoted] = useState(false);
  const [upvoteCount, setUpvoteCount] = useState(0);
  useEffect(() => {
    isAuthenticated(undefined as any).then((auth) => {
      if (auth) {
        // Fetch the current upvote status and count for the post
        fetch("/api/post/" + postId + "/upvote-status")
          .then((res) => res.json())
          .then((data) => {
            setUpvoted(data.upvoted);
            setUpvoteCount(data.upvoteCount);
          });
      } else {
        // If not authenticated, they should be redirected to the login page or shown a message
        // For now, we'll just set the upvote count to 0 and disable the button
        setUpvoted(false);
        setUpvoteCount(0);
        redirect("/login");
      }
    });
  }, [postId]);

  const handleUpvote = () => {
    // Toggle thue upvote status
    const newUpvoted = !upvoted;
    setUpvoted(newUpvoted);
    setUpvoteCount((prev) => prev + (newUpvoted ? 1 : -1));

    // Send the upvote action to the server
    fetch("/api/post/" + postId + "/upvote", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ upvote: newUpvoted }),
    });
  };

  return (
    <button
      className={`upvote-button ${upvoted ? "upvoted" : ""}`}
      onClick={handleUpvote}
    >
      Upvote {upvoteCount > 0 && <span>({upvoteCount})</span>}
    </button>
  );
};

export default UpVote;
