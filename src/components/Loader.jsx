import React from "react";

export default function Loader() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="text-white">Loading PurpleVerse...</div>
    </div>
  );
}
