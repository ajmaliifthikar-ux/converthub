"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function InstagramDownloader() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const download = () => {
    if (!url.trim()) return;
    setLoading(true);
    setTimeout(() => {
      alert("Instagram download requires a backend proxy or API (e.g., rapidapi.com/instagram-downloader). Add a serverless function to handle this.");
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold mb-2">Instagram Downloader</h1>
        <p className="text-sm text-neutral-400 mb-6">Download posts, reels, and carousels.</p>
        <div className="bg-brand/10 border border-brand/20 rounded-lg p-4 mb-6 text-sm text-brand">
          ⚠️ For personal use only. Respect Instagram Terms of Service.
        </div>
        <input type="text" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://instagram.com/p/..."
          className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand mb-4 placeholder:text-neutral-600" />
        <button onClick={download} disabled={loading} className="px-5 py-2 bg-brand rounded text-sm font-semibold hover:opacity-90 disabled:opacity-30 transition-opacity">
          {loading ? "Fetching…" : "Download"}
        </button>
      </div>
    </div>
  );
}
