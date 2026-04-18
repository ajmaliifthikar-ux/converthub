"use client";
import { useEffect } from "react";
export default function AdBanner({ slot, format = "auto" }: { slot: string; format?: string }) {
  useEffect(() => {
    try {
      (window as any).adsbygoogle = (window as any).adsbygoogle || [];
      (window as any).adsbygoogle.push({});
    } catch {}
  }, []);
  return (
    <ins className="adsbygoogle block text-center"
      data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive="true"
    />
  );
}
