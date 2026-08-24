import { NextResponse } from "next/server";
import { authenticateRequest } from "../../../lib/serverSupabase";
import { createPolarClient, getAppUrl } from "../../../lib/polar";

export async function POST(request: Request) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    if (!process.env.POLAR_ACCESS_TOKEN) {
      return NextResponse.json({ error: "Polar is not configured" }, { status: 503 });
    }

    const session = await createPolarClient().customerSessions.create({
      externalCustomerId: auth.user.id,
      returnUrl: `${getAppUrl()}/billing`,
    });
    return NextResponse.json({ url: session.customerPortalUrl });
  } catch (error) {
    console.error("Billing portal error", error);
    return NextResponse.json({ error: "Could not open subscription portal" }, { status: 500 });
  }
}
