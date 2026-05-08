import cloudinary from "@/lib/cloudinary";
import { NextResponse } from "next/server";

export async function DELETE(req) {
  try {
    const { publicId, resourceType } = await req.json();

    await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType || "image",
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Delete error:", err);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
