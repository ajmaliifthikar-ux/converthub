export const runtime = "edge";

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const file = form.get("file") as File;
    const format = form.get("format") as string;

    if (!file) return Response.json({ error: "No file" }, { status: 400 });

    // For server-side conversions, we'd need more compute
    // Edge functions are limited, so heavy processing stays client-side
    return Response.json({
      message: "File received",
      name: file.name,
      size: file.size,
      targetFormat: format,
      note: "For heavy conversions, use the client-side tools",
    });
  } catch {
    return Response.json({ error: "Failed" }, { status: 500 });
  }
}
