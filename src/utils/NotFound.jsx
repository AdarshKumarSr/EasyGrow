import React from "react";
import { Link } from "react-router-dom";
import Button from "./Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#f5f5fb] px-4 text-center">
      <div className="mb-6">
        <span className="font-display text-[120px] font-extrabold text-[#3b3dbf] leading-none opacity-10 select-none">
          404
        </span>
      </div>
      <h1 className="font-display text-3xl font-bold text-[#0f0f1a] mb-3">
        Page Not Found
      </h1>
      <p className="text-[#6b6b8a] text-base mb-8 max-w-md">
        Oops! The page you're looking for doesn't exist or has been moved. Let's
        get you back on track.
      </p>
      <Link to="/">
        <Button variant="primary" size="lg">
          Back to Home
        </Button>
      </Link>
    </div>
  );
}
