"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function SocialDownloader() {
  const [url, setUrl] = useState("");
  const [platform, setPlatform] = useState<"tiktok" | "snapchat" | "twitter">("tiktok");

  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold mb-2">Social Media Downloader</h1>
        <p className="text-sm text-neutral-400 mb-6">TikTok, Snapchat, Twitter/X</p>
        <div className="bg-brand/10 border border-brand/20 rounded-lg p-4 mb-6 text-sm text-brand">
          ⚠️ For personal use only. Respect platform Terms of Service.
        </div>
        <div className="flex gap-2 mb-4">
          {(["tiktok", "snapchat", "twitter"] as const).map((p) => (
            <button key={p} onClick={() => setPlatform(p)} className={`px-3 py-1.5 rounded text-xs border capitalize ${platform === p ? "bg-brand border-brand" : "border-white/10 text-neutral-400"}`}>{p}</button>
          ))}
        </div>
        <input type="text" value={url} onChange={(e) => setUrl(e.target.value)} placeholder={`Paste ${platform} URL...`}
          className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand mb-4 placeholder:text-neutral-600" />
        <button onClick={() => alert("Requires backend proxy or API integration (e.g., RapidAPI).")} className="px-5 py-2 bg-brand rounded text-sm font-semibold hover:opacity-90 transition-opacity">
          Download
        </button>
      </div>
    </div>
  );
}
