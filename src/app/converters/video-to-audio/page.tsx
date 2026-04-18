"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function VideoToAudio() {
  const [file, setFile] = useState<File | null>(null);
  const [converting, setConverting] = useState(false);

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] || null);
  };

  const extract = async () => {
    if (!file) return;
    setConverting(true);
    const video = document.createElement("video");
    video.src = URL.createObjectURL(file);
    await new Promise((res) => { video.onloadedmetadata = () => res(null); });

    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const source = ctx.createMediaElementSource(video);
    const dest = ctx.createMediaStreamDestination();
    source.connect(dest);

    const recorder = new MediaRecorder(dest.stream);
    const chunks: Blob[] = [];
    recorder.ondataavailable = (e) => chunks.push(e.data);
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: "audio/webm" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = "extracted-audio.webm"; a.click();
      URL.revokeObjectURL(url);
      setConverting(false);
    };

    recorder.start();
    video.play();
    video.onended = () => recorder.stop();
  };

  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold mb-2">Video → Audio</h1>
        <p className="text-sm text-neutral-400 mb-6">Extract audio track from any video.</p>
        <label className="block w-full h-40 border-2 border-dashed border-white/20 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-brand/50 transition-colors mb-4">
          <span className="text-3xl mb-2">🎬</span>
          <span className="text-sm text-neutral-400">Drop video or click to upload</span>
          <input type="file" accept="video/*" className="hidden" onChange={onFile} />
        </label>
        {file && <p className="text-sm text-neutral-300 mb-4">{file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)</p>}
        <button onClick={extract} disabled={!file || converting} className="px-5 py-2 bg-brand rounded text-sm font-semibold hover:opacity-90 disabled:opacity-30 transition-opacity">
          {converting ? "Extracting…" : "Extract Audio"}
        </button>
      </div>
    </div>
  );
}
