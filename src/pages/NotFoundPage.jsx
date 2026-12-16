import React from "react";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";

export const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: "var(--bg-page)", color: "var(--text)" }}>
      <div className="section-card text-center max-w-md space-y-5">
        <div className="sq-trio justify-center" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <h1 className="text-6xl font-extrabold" style={{ color: "var(--sq-4)" }}>
          404
        </h1>
        <h2 className="text-xl font-bold">Page Not Found</h2>
        <p className="text-sm" style={{ color: "var(--secondary)" }}>
          The page you are looking for doesn&apos;t exist or has been moved to another URL.
        </p>
        <div>
          <Link to="/" className="btn btn-filled">
            <Home className="w-4 h-4" />
            <span>Return to Portfolio</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
