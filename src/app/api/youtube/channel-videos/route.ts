import { NextResponse } from "next/server";
import { fetchYoutubeChannelVideos } from "../../../../lib/youtube/fetchChannelVideos";

export const dynamic = "force-dynamic";

/** Public JSON for client components; cached at the edge for 1h when populated. */
export async function GET() {
  const videos = await fetchYoutubeChannelVideos();
  return NextResponse.json(
    { videos },
    {
      headers: {
        "Cache-Control":
          videos.length > 0
            ? "public, s-maxage=3600, stale-while-revalidate=86400"
            : "public, s-maxage=30, stale-while-revalidate=30",
      },
    }
  );
}
