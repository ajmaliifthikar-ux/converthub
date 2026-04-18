export const runtime = "edge";

export async function POST(req: Request) {
  try {
    const { url, type } = await req.json();
    if (!url) return Response.json({ error: "URL required" }, { status: 400 });

    // Use RapidAPI or similar service for downloads
    // This is a proxy endpoint - in production, integrate with:
    // - RapidAPI YouTube Downloader
    // - ytdownloader.io API
    // - Or self-hosted yt-dlp via a lightweight service

    if (type === "youtube") {
      // Placeholder: redirect to external service
      return Response.json({
        message: "Use an external API like RapidAPI YouTube Downloader",
        endpoints: [
          "https://rapidapi.com/ytjar/api/youtube-mp36",
          "https://rapidapi.com/Glavier/api/youtube107",
        ],
        url,
      });
    }

    if (type === "instagram") {
      return Response.json({
        message: "Use an external API like RapidAPI Instagram Downloader",
        endpoints: [
          "https://rapidapi.com/maatootz/api/instagram-downloader-download-instagram-videos-stories",
        ],
        url,
      });
    }

    return Response.json({ error: "Unknown type" }, { status: 400 });
  } catch {
    return Response.json({ error: "Failed" }, { status: 500 });
  }
}
