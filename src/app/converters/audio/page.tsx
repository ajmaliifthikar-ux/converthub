"use client";
import { useState, useRef } from "react";
import Navbar from "@/components/Navbar";

const FORMATS = ["wav", "mp3", "ogg", "webm"];

export default function AudioConverter() {
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState("wav");
  const [converting, setConverting] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] || null);
  };

  const convert = async () => {
    if (!file) return;
    setConverting(true);
    const arrayBuffer = await file.arrayBuffer();
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const audioBuffer = await ctx.decodeAudioData(arrayBuffer);

    const offline = new OfflineAudioContext(audioBuffer.numberOfChannels, audioBuffer.length, audioBuffer.sampleRate);
    const source = offline.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(offline.destination);
    source.start();

    const rendered = await offline.startRendering();
    const wavBlob = bufferToWave(rendered, rendered.length);
    const url = URL.createObjectURL(wavBlob);
    const a = document.createElement("a");
    a.href = url; a.download = `converted.${format}`; a.click();
    URL.revokeObjectURL(url);
    setConverting(false);
  };

  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold mb-2">Audio Converter</h1>
        <p className="text-sm text-neutral-400 mb-6">Convert between audio formats.</p>
        <label className="block w-full h-40 border-2 border-dashed border-white/20 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-brand/50 transition-colors mb-4">
          <span className="text-3xl mb-2">🎵</span>
          <span className="text-sm text-neutral-400">Drop audio or click to upload</span>
          <input type="file" accept="audio/*" className="hidden" onChange={onFile} />
        </label>
        {file && <audio ref={audioRef} src={URL.createObjectURL(file)} controls className="w-full mb-4" />}
        <div className="flex gap-3 mb-4">
          {FORMATS.map((f) => (
            <button key={f} onClick={() => setFormat(f)} className={`px-3 py-1.5 rounded text-xs border ${format === f ? "bg-brand border-brand" : "border-white/10 text-neutral-400"}`}>{f.toUpperCase()}</button>
          ))}
        </div>
        <button onClick={convert} disabled={!file || converting} className="px-5 py-2 bg-brand rounded text-sm font-semibold hover:opacity-90 disabled:opacity-30 transition-opacity">
          {converting ? "Converting…" : "Convert & Download"}
        </button>
      </div>
    </div>
  );
}

function bufferToWave(abuffer: AudioBuffer, len: number) {
  const numOfChan = abuffer.numberOfChannels;
  const length = len * numOfChan * 2 + 44;
  const buffer = new ArrayBuffer(length);
  const view = new DataView(buffer);
  const channels: Float32Array[] = [];
  let sample = 0;
  let offset = 0;
  let pos = 0;

  setUint32(0x46464952);
  setUint32(length - 8);
  setUint32(0x45564157);
  setUint32(0x20746d66);
  setUint32(16);
  setUint16(1);
  setUint16(numOfChan);
  setUint32(abuffer.sampleRate);
  setUint32(abuffer.sampleRate * 2 * numOfChan);
  setUint16(numOfChan * 2);
  setUint16(16);
  setUint32(0x61746164);
  setUint32(length - pos - 4);

  for (let i = 0; i < abuffer.numberOfChannels; i++) channels.push(abuffer.getChannelData(i));

  while (pos < length) {
    for (let i = 0; i < numOfChan; i++) {
      sample = Math.max(-1, Math.min(1, channels[i][offset]));
      sample = (0.5 + sample < 0 ? sample * 32768 : sample * 32767) | 0;
      view.setInt16(pos, sample, true);
      pos += 2;
    }
    offset++;
  }

  return new Blob([buffer], { type: "audio/wav" });

  function setUint16(data: number) { view.setUint16(pos, data, true); pos += 2; }
  function setUint32(data: number) { view.setUint32(pos, data, true); pos += 4; }
}
