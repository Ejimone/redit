import { useState, useEffect } from "react";
import { isAuthenticated } from "@/app/api/auth/middleware";
import { redirect } from "next/navigation";

const DownVote = ({ postId }: { postId: string }) => {
  const [downvoted, setDownvoted] = useState(false);
  const [downvoteCount, setDownvoteCount] = useState(0);
  useEffect(() => {
    isAuthenticated(undefined as any).then((auth) => {
      if (auth) {
        // Fetch the current downvote status and count for the post
        fetch("/api/post/" + postId + "/downvote-status")
          .then((res) => res.json())
          .then((data) => {
            setDownvoted(data.downvoted);
            setDownvoteCount(data.downvoteCount);
          });
      } else {
        // If not authenticated, they should be redirected to the login page or shown a message
        // For now, we'll just set the downvote count to 0 and disable the button
        setDownvoted(false);
        setDownvoteCount(0);
        redirect("/login");
      }
    });
  }, [postId]);

  const handleDownvote = () => {
    // Toggle the downvote status
    const newDownvoted = !downvoted;
    setDownvoted(newDownvoted);
    setDownvoteCount((prev) => prev + (newDownvoted ? 1 : -1));

    // Send the downvote action to the server
    fetch("/api/post/" + postId + "/downvote", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ downvote: newDownvoted }),
    });
  };

  return (
    <button
      className={`downvote-button ${downvoted ? "downvoted" : ""}`}
      onClick={handleDownvote}
    >
      Downvote {downvoteCount > 0 && <span>({downvoteCount})</span>}
    </button>
  );
};

export default DownVote;
