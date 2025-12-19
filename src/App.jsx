import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./Oauth";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import Home from "./components/Home";
import Dashboard from "./components/DashBoard";
import PeertoPeer from "./components/PeertoPeer";
import Blogs from "./components/Blogs";
import PostedBlogs from "./components/PostedBlogs"; // ✅ Import the new component

// 🔒 Protected route wrapper
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/signin" />;
}

// 🌿 Public route wrapper
function PublicRoute({ children }) {
  const { user } = useAuth();
  return !user ? children : <Navigate to="/home" />;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="font-[Poppins]">
          <Routes>
            {/* 🌿 Public Routes */}
            <Route
              path="/signin"
              element={
                <PublicRoute>
                  <SignIn />
                </PublicRoute>
              }
            />
            <Route
              path="/signup"
              element={
                <PublicRoute>
                  <SignUp />
                </PublicRoute>
              }
            />

            {/* 🔒 Protected Routes */}
            <Route
              path="/home"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/chatroom"
              element={
                <ProtectedRoute>
                  <PeertoPeer />
                </ProtectedRoute>
              }
            />
            <Route
              path="/blogs"
              element={
                <ProtectedRoute>
                  <Blogs />
                </ProtectedRoute>
              }
            />
            <Route
              path="/postedblogs"
              element={
                <ProtectedRoute>
                  <PostedBlogs />
                </ProtectedRoute>
              }
            />

            {/* 🚪 Default Redirect */}
            <Route path="*" element={<Navigate to="/signin" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;