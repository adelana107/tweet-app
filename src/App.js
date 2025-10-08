import "./App.css";
import { useState } from "react";

export default function App() {
  return (
    <div>
      <Tweet/>
    </div>
  );
}

function Tweet() {
  return (
    <div className="tweet">
      <p>I love Nigeria 🇳🇬</p>
      <Like />
      <Comment /> {/* comment now under Like */}
    </div>
  );
}

function Like() {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(0);

  function handleLike() {
    setCount((prev) => (liked ? prev - 1 : prev + 1));
    setLiked(!liked);
  }

  return (
    <div className="like" onClick={handleLike}>
      {liked ? "❤️" : "♡"} <span style={{ marginLeft: "6px" }}>{count}</span>
    </div>
  );
}

function Comment() {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  function handlePost() {
    if (comment.trim() === "") return;
    setComments([...comments, comment]);
    setComment("");
  }

  return (
    <div className="comment-section">
      comment:{" "}
      <input
        placeholder="enter comment here"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <button onClick={handlePost}>Post</button>
      {/* show comments below */}
      <div className="comments">
        {comments.map((c, i) => (
          <p key={i}>{c}</p>
        ))}
      </div>
    </div>
  );
}
