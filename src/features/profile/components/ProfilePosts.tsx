"use client";
import { useState } from "react";

const posts = [
  {
    id: 1,
    date: "15 December 2026",
    content:
      "Great reconnecting with everyone. Looking forward to more opportunities to give back to our school.",
    likes: 12,
    comments: 4,
  },
  {
    id: 2,
    date: "20 November 2026",
    content:
      "Looking forward to our next alumni reunion. The memories never get old!",
    likes: 8,
    comments: 2,
  },
];

export default function ProfilePosts() {
  const [newPost, setNewPost] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!newPost.trim()) return;

    console.log("New post:", newPost);
    setNewPost("");
  }

  return (
    <section className="space-y-5 p-5">
      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          value={newPost}
          onChange={(event) => setNewPost(event.target.value)}
          placeholder="Share an update with your classmates..."
          rows={3}
          className="border-line bg-surface text-ink w-full rounded-xl border p-3 text-sm"
        />

        <button
          type="submit"
          className="bg-royal rounded-full px-5 py-2 text-sm font-semibold text-white"
        >
          Share post
        </button>
      </form>

      <div className="space-y-4">
        {posts.map((post) => (
          <article key={post.id} className="border-line rounded-xl border p-4">
            <p className="text-ink-soft text-xs">{post.date}</p>

            <p className="text-ink mt-3 text-sm leading-relaxed">
              {post.content}
            </p>

            <div className="text-ink-soft mt-4 flex gap-5 text-xs">
              <span>{post.likes} likes</span>
              <span>{post.comments} comments</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
