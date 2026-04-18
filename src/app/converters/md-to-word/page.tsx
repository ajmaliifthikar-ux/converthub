"use client";
import { useState } from "react";
import { Document, Packer, Paragraph, TextRun } from "docx";
import Navbar from "@/components/Navbar";

export default function MdToWord() {
  const [md, setMd] = useState("");
  const [filename, setFilename] = useState("converted");

  const convert = async () => {
    const lines = md.split("\n");
    const children: Paragraph[] = [];
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.startsWith("# ")) children.push(new Paragraph({ text: trimmed.replace("# ", ""), heading: "Heading1" }));
      else if (trimmed.startsWith("## ")) children.push(new Paragraph({ text: trimmed.replace("## ", ""), heading: "Heading2" }));
      else if (trimmed.startsWith("### ")) children.push(new Paragraph({ text: trimmed.replace("### ", ""), heading: "Heading3" }));
      else if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) children.push(new Paragraph({ text: "• " + trimmed.slice(2), bullet: { level: 0 } }));
      else if (trimmed) children.push(new Paragraph({ children: [new TextRun(trimmed)] }));
    }
    const doc = new Document({ sections: [{ properties: {}, children }] });
    const blob = await Packer.toBlob(doc);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `${filename}.docx`; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold mb-2">Markdown → Word</h1>
        <p className="text-sm text-neutral-400 mb-6">Paste Markdown and download as DOCX.</p>
        <textarea value={md} onChange={(e) => setMd(e.target.value)} placeholder="# Heading\n\nYour markdown..."
          className="w-full h-64 bg-surface border border-white/10 rounded-lg p-4 text-sm focus:outline-none focus:border-brand resize-none placeholder:text-neutral-600" />
        <div className="flex gap-3 mt-4">
          <input value={filename} onChange={(e) => setFilename(e.target.value)} className="bg-surface border border-white/10 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand w-48" />
          <button onClick={convert} disabled={!md.trim()} className="px-5 py-2 bg-brand rounded text-sm font-semibold hover:opacity-90 disabled:opacity-30 transition-opacity">Download DOCX</button>
        </div>
      </div>
    </div>
  );
}
