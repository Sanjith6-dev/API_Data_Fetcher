import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState("general");

  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoading(true);
      try {
        // Using JSONPlaceholder for fake posts
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await response.json();

        // Simulating filtering based on category
        const filteredPosts = data.slice(
          categoryFilter === "general" ? 0 : categoryFilter === "categoryA" ? 10 : 20,
          categoryFilter === "general" ? 10 : categoryFilter === "categoryA" ? 20 : 30
        );

        setPosts(filteredPosts);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, [categoryFilter]);

  return (
    <div className="app">
      <h1>Dynamic API Data Fetcher</h1>

      <div className="buttons">
        <button onClick={() => setCategoryFilter("general")}>General</button>
        <button onClick={() => setCategoryFilter("categoryA")}>Category A</button>
        <button onClick={() => setCategoryFilter("categoryB")}>Category B</button>
      </div>

      {isLoading ? (
        <p className="loading">Loading...</p>
      ) : (
        <ul className="post-list">
          {posts.map((post) => (
            <li key={post.id} className="post-item">
              {post.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
