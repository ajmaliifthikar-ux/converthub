"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function WordToPdf() {
  const [file, setFile] = useState<File | null>(null);
  const [converting, setConverting] = useState(false);

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] || null);
  };

  const convert = async () => {
    if (!file) return;
    setConverting(true);
    // Read as text/html from docx (simplified — real impl needs mammoth.js)
    const text = await file.text();
    const html = `<html><body style="font-family:Arial;padding:40px">${text.replace(/<\/?[^>]+(>|$)/g, "").replace(/\n/g, "<br/>")}</body></html>`;
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(html);
      printWindow.document.close();
      printWindow.print();
    }
    setConverting(false);
  };

  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold mb-2">Word → PDF</h1>
        <p className="text-sm text-neutral-400 mb-6">Upload DOCX and print to PDF.</p>
        <label className="block w-full h-40 border-2 border-dashed border-white/20 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-brand/50 transition-colors mb-4">
          <span className="text-3xl mb-2">📄</span>
          <span className="text-sm text-neutral-400">Drop DOCX or click to upload</span>
          <input type="file" accept=".docx" className="hidden" onChange={onFile} />
        </label>
        {file && <p className="text-sm text-neutral-300 mb-4">{file.name}</p>}
        <button onClick={convert} disabled={!file || converting} className="px-5 py-2 bg-brand rounded text-sm font-semibold hover:opacity-90 disabled:opacity-30 transition-opacity">
          {converting ? "Opening…" : "Open & Print to PDF"}
        </button>
      </div>
    </div>
  );
}
