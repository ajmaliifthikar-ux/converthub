import Navbar from "@/components/Navbar";
import Link from "next/link";

const downloaders = [
  { href: "/downloaders/video", label: "Video Downloader", desc: "Download YouTube videos as MP4 or MP3" },
  { href: "/downloaders/instagram", label: "Instagram Downloader", desc: "Download posts, reels, and carousels" },
  { href: "/downloaders/social", label: "Social Media Downloader", desc: "TikTok, Snapchat, Twitter/X videos" },
];

export default function DownloadersPage() {
  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold mb-8">Media Downloaders</h1>
        <div className="bg-brand/10 border border-brand/20 rounded-lg p-4 mb-6 text-sm text-brand">
          ⚠️ Downloaders are for personal use only. Respect copyright and platform Terms of Service.
        </div>
        <div className="space-y-3">
          {downloaders.map((d) => (
            <Link key={d.href} href={d.href}
              className="flex items-center justify-between bg-surface border border-white/10 rounded-lg p-4 hover:border-brand/50 transition-all">
              <div>
                <h3 className="font-semibold">{d.label}</h3>
                <p className="text-sm text-neutral-400">{d.desc}</p>
              </div>
              <span className="text-brand text-xl">→</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
