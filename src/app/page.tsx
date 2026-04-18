import Navbar from "@/components/Navbar";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";

const tools = [
  { href: "/converters/md-to-word", label: "MD → Word", icon: "📝", desc: "Markdown to DOCX" },
  { href: "/converters/word-to-pdf", label: "Word → PDF", icon: "📄", desc: "DOCX to PDF" },
  { href: "/converters/image", label: "Image Converter", icon: "🖼️", desc: "PNG, JPG, WEBP, SVG" },
  { href: "/converters/audio", label: "Audio Converter", icon: "🎵", desc: "MP3, WAV, OGG, AAC" },
  { href: "/converters/video-to-audio", label: "Video → Audio", icon: "🎬", desc: "Extract audio from video" },
  { href: "/downloaders/video", label: "Video Downloader", icon: "⬇️", desc: "YouTube to MP3/MP4" },
  { href: "/downloaders/instagram", label: "Instagram", icon: "📸", desc: "Posts, Reels, Carousel" },
  { href: "/downloaders/social", label: "Social Media", icon: "🌐", desc: "TikTok, Snapchat, Twitter" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
          <BrandLogo firstWord="file" secondWord="forge" size="lg" /> <span className="text-white">Anything</span>
        </h1>
        <p className="text-lg text-neutral-400 max-w-xl mx-auto mb-10">
          Free file converters and media downloaders. No signup. No limits.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {tools.map((t) => (
            <Link key={t.href} href={t.href}
              className="bg-surface border border-white/10 rounded-xl p-5 hover:border-brand/50 transition-all group text-left">
              <div className="text-3xl mb-3">{t.icon}</div>
              <h3 className="font-semibold text-sm group-hover:text-brand transition-colors">{t.label}</h3>
              <p className="text-xs text-neutral-500 mt-1">{t.desc}</p>
            </Link>
          ))}
        </div>
      </section>
      <footer className="border-t border-white/10 py-6 text-center text-xs text-neutral-500">
        <BrandLogo firstWord="file" secondWord="forge" size="sm" /> — Free & Open Source — Built by Mohamed Ajmal Ifthikar
      </footer>
    </div>
  );
}
