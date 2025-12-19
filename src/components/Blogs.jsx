import React, { useState } from "react";
import { db, auth } from "../firebase/config";
import { collection, addDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const Blogs = () => {
  const [title, setTitle] = useState("");
  const [story, setStory] = useState("");
  const [tips, setTips] = useState("");
  const navigate = useNavigate();

  // Submit new blog and navigate to PostedBlogs
  const postBlog = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;

    if (!user) {
      alert("Please login to post a blog");
      return;
    }

    try {
      await addDoc(collection(db, "blogs"), {
        title,
        story,
        tips,
        authorId: user.uid,
        authorName: user.displayName || "Anonymous",
        createdAt: new Date()
      });

      // Clear form and navigate to PostedBlogs
      setTitle("");
      setStory("");
      setTips("");
      navigate("/postedblogs"); // ✅ Automatically navigate after posting
    } catch (error) {
      console.error("Error posting blog:", error);
      alert("Error posting blog. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold mb-2 text-gray-800 text-center">Share Your Recovery Story ✨</h1>
          <p className="text-gray-600 text-center mb-8">Your story can inspire and help others</p>

          {/* Blog Form */}
          <form onSubmit={postBlog} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Blog Title</label>
              <input
                type="text"
                placeholder="Give your story a meaningful title"
                className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Your Story</label>
              <textarea
                placeholder="Share your journey, challenges, and how you overcame them..."
                className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                rows="6"
                value={story}
                onChange={(e) => setStory(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tips & Advice</label>
              <textarea
                placeholder="What advice would you give to others going through similar situations?"
                className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                rows="4"
                value={tips}
                onChange={(e) => setTips(e.target.value)}
                required
              />
            </div>

            {/* ✅ Only one button now - Post Blog */}
            <button
              type="submit"
              className="w-full bg-emerald-600 text-white px-6 py-4 rounded-lg hover:bg-emerald-700 transition-colors duration-300 font-medium text-lg"
            >
              📝 Post Blog
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Blogs;