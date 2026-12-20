import { NextResponse } from "next/server";
import { fetchMarketSnapshot } from "../../../../lib/markets/fetchMarketSnapshot";

export const dynamic = "force-dynamic";

/** Public market snapshot for business articles; cached at the edge ~2 min when populated. */
export async function GET() {
  const snapshot = await fetchMarketSnapshot();
  const hasData =
    snapshot.quotes.length > 0 ||
    snapshot.topGainers.length > 0 ||
    snapshot.topLosers.length > 0;
  return NextResponse.json(snapshot, {
    headers: {
      "Cache-Control": hasData
        ? "public, s-maxage=120, stale-while-revalidate=300"
        : "public, s-maxage=15, stale-while-revalidate=15",
    },
  });
}
