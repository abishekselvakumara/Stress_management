import React, { useState, useEffect } from "react";
import { db } from "../firebase/config";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const PostedBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch blogs in realtime
  useEffect(() => {
    const q = query(collection(db, "blogs"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setBlogs(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading blogs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Recovery Stories 📖</h1>
          <p className="text-gray-600 text-lg mb-6">Inspiring stories from our community</p>
          <button
            onClick={() => navigate("/blogs")} 
            className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors duration-300 font-medium text-lg"
          >
            ✨ Share Your Story
          </button>
        </div>

        {/* Blogs List */}
        {blogs.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl shadow-lg">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">No Blogs Yet</h3>
            <p className="text-gray-500 mb-6">Be the first to share your recovery story!</p>
            <button
              onClick={() => navigate("/blogs")}  
              className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors duration-300 font-medium"
            >
              Share Your Story
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {blogs.map((blog) => (
              <div key={blog.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <h2 className="text-2xl font-bold text-gray-800 mb-3">{blog.title}</h2>
                
                <div className="prose max-w-none mb-4">
                  <p className="text-gray-700 whitespace-pre-line leading-relaxed">{blog.story}</p>
                </div>

                <div className="bg-emerald-50 rounded-lg p-4 border-l-4 border-emerald-500 mb-4">
                  <h4 className="font-bold text-emerald-700 text-lg mb-2">💡 Tips & Advice</h4>
                  <p className="text-gray-700 whitespace-pre-line">{blog.tips}</p>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center text-white font-medium">
                      {blog.authorName?.charAt(0)?.toUpperCase() || 'A'}
                    </div>
                    <span className="text-gray-600 font-medium">{blog.authorName}</span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {blog.createdAt?.toDate?.().toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PostedBlogs;