"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function VideoDownloader() {
  const [url, setUrl] = useState("");
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");

  const download = async () => {
    if (!url.trim()) return;
    setDownloading(true); setError("");
    // Note: Real implementation needs a backend proxy due to CORS
    setTimeout(() => {
      setError("This feature requires a backend proxy for YouTube downloads. Add a serverless function or use an API like ytdownloader.io");
      setDownloading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold mb-2">Video Downloader</h1>
        <p className="text-sm text-neutral-400 mb-6">Paste a YouTube URL to download MP4 or MP3.</p>
        <div className="bg-brand/10 border border-brand/20 rounded-lg p-4 mb-6 text-sm text-brand">
          ⚠️ For personal use only. Respect copyright and YouTube Terms of Service.
        </div>
        <input type="text" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://youtube.com/watch?v=..."
          className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand mb-4 placeholder:text-neutral-600" />
        <div className="flex gap-3">
          <button onClick={download} disabled={downloading} className="px-5 py-2 bg-brand rounded text-sm font-semibold hover:opacity-90 disabled:opacity-30 transition-opacity">
            {downloading ? "Processing…" : "Download"}
          </button>
        </div>
        {error && <p className="text-sm text-red-400 mt-4">{error}</p>}
      </div>
    </div>
  );
}
