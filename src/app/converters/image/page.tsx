"use client";
import { useState, useRef } from "react";
import Navbar from "@/components/Navbar";

const FORMATS = ["png", "jpg", "webp", "bmp"];

export default function ImageConverter() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [format, setFormat] = useState("png");
  const [quality, setQuality] = useState(0.9);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    const reader = new FileReader();
    reader.onload = (ev) => setPreview(ev.target?.result as string);
    reader.readAsDataURL(f);
  };

  const convert = () => {
    if (!file || !preview) return;
    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current!;
      canvas.width = img.width; canvas.height = img.height;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = `converted.${format}`; a.click();
        URL.revokeObjectURL(url);
      }, `image/${format === "jpg" ? "jpeg" : format}`, quality);
    };
    img.src = preview;
  };

  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold mb-2">Image Converter</h1>
        <p className="text-sm text-neutral-400 mb-6">PNG, JPG, WEBP, BMP</p>
        <label className="block w-full h-40 border-2 border-dashed border-white/20 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-brand/50 transition-colors mb-4">
          <span className="text-3xl mb-2">🖼️</span>
          <span className="text-sm text-neutral-400">Drop image or click to upload</span>
          <input type="file" accept="image/*" className="hidden" onChange={onFile} />
        </label>
        {preview && <img src={preview} alt="preview" className="max-h-48 rounded mb-4 border border-white/10" />}
        <div className="flex gap-3 mb-4">
          {FORMATS.map((f) => (
            <button key={f} onClick={() => setFormat(f)} className={`px-3 py-1.5 rounded text-xs border ${format === f ? "bg-brand border-brand" : "border-white/10 text-neutral-400"}`}>{f.toUpperCase()}</button>
          ))}
        </div>
        <div className="mb-4">
          <label className="text-xs text-neutral-400">Quality: {Math.round(quality * 100)}%</label>
          <input type="range" min={0.1} max={1} step={0.05} value={quality} onChange={(e) => setQuality(parseFloat(e.target.value))} className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white" />
        </div>
        <button onClick={convert} disabled={!file} className="px-5 py-2 bg-brand rounded text-sm font-semibold hover:opacity-90 disabled:opacity-30 transition-opacity">Convert & Download</button>
        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  );
}
