import cloudinary from "@/lib/cloudinary";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const folder = searchParams.get("folder"); // subfolder name e.g. "travel"

    const prefix = folder ? `my-gallery/${folder}/` : "my-gallery/";

    const [images, videos] = await Promise.all([
      cloudinary.api.resources({
        type: "upload",
        prefix,
        resource_type: "image",
        max_results: 500,
      }),
      cloudinary.api.resources({
        type: "upload",
        prefix,
        resource_type: "video",
        max_results: 500,
      }),
    ]);

    const media = [
      ...images.resources.map((r) => ({ ...r, kind: "image" })),
      ...videos.resources.map((r) => ({ ...r, kind: "video" })),
    ].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    return NextResponse.json({ media });
  } catch (err) {
    console.error("List error:", err);
    return NextResponse.json({ error: "Failed to fetch media" }, { status: 500 });
  }
}
