import Navbar from "@/components/Navbar";
import Link from "next/link";

const converters = [
  { href: "/converters/md-to-word", label: "MD → Word", desc: "Convert Markdown files to Microsoft Word format" },
  { href: "/converters/word-to-pdf", label: "Word → PDF", desc: "Convert DOCX files to PDF documents" },
  { href: "/converters/image", label: "Image Converter", desc: "Convert between PNG, JPG, WEBP, SVG, GIF" },
  { href: "/converters/audio", label: "Audio Converter", desc: "Convert between MP3, WAV, OGG, AAC, FLAC" },
  { href: "/converters/video-to-audio", label: "Video → Audio", desc: "Extract MP3 or WAV from any video file" },
];

export default function ConvertersPage() {
  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold mb-8">File Converters</h1>
        <div className="space-y-3">
          {converters.map((c) => (
            <Link key={c.href} href={c.href}
              className="flex items-center justify-between bg-surface border border-white/10 rounded-lg p-4 hover:border-brand/50 transition-all">
              <div>
                <h3 className="font-semibold">{c.label}</h3>
                <p className="text-sm text-neutral-400">{c.desc}</p>
              </div>
              <span className="text-brand text-xl">→</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
