import { NextResponse } from "next/server";

// Mock endpoint for prototype.
// Real AI image generation integration (e.g. image model API) can be wired here later.
// This endpoint intentionally does NOT call any AI service.
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const config = body?.config ?? null;

    // Simulate processing latency
    await new Promise((r) => setTimeout(r, 800));

    return NextResponse.json({
      ok: true,
      simulated: true,
      message:
        "Prototype simulation only. AI image generation is not connected yet.",
      result: {
        id: `LNG-${Date.now().toString(36).toUpperCase()}`,
        createdAt: new Date().toISOString(),
        config,
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, simulated: true, message: "Invalid request." },
      { status: 400 }
    );
  }
}
