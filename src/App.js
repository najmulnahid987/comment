import "./App.css";
import { useState, useEffect, useRef } from "react";
import {
  auth,
  loginWithGoogle,
  logout,
  addComment,
  fetchComments,
} from "./firebase";

function App() {
  const [user, setUser] = useState(null);
  const [comments, setComments] = useState([]);
  const [comment, setComment] = useState("");
  const inputRef = useRef();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      setUser(u);
      if (u) inputRef.current?.focus();
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const loadComments = async () => {
      const data = await fetchComments();
      setComments(data);
    };
    loadComments();
  }, []);

  const handleLogin = async () => {
    try {
      await loginWithGoogle();
    } catch (err) {
      if (err.code === "auth/popup-closed-by-user") {
        console.log("User closed the login popup.");
      } else {
        console.error("Login failed:", err);
      }
    }
  };

  const handlePost = async () => {
    if (comment.trim() === "") return;
    await addComment(comment, user);
    setComment("");
    inputRef.current.focus();
    setComments(await fetchComments());
  };

  return (
    <div style={{ maxWidth: 500, margin: "auto", textAlign: "center" }}>
      <h2>💬 Simple Comment App</h2>

      {!user ? (
        <button onClick={handleLogin}>Login with Google</button>
      ) : (
        <>
          <p>
            Welcome, {user.displayName} <button onClick={logout}>Logout</button>
          </p>
          <input
            ref={inputRef}
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write a comment..."
          />
          <button onClick={handlePost}>Post</button>

          <h3>All Comments</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {comments.map((c, i) => (
              <li key={i}>
                <strong>{c.user}:</strong> {c.text}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;
