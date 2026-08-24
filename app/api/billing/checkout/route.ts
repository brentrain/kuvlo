import { NextResponse } from "next/server";
import { authenticateRequest } from "../../../lib/serverSupabase";
import { createPolarClient, getAppUrl } from "../../../lib/polar";

export async function POST(request: Request) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const productId = process.env.POLAR_PRODUCT_ID;
    if (!process.env.POLAR_ACCESS_TOKEN || !productId) {
      return NextResponse.json({ error: "Polar is not configured" }, { status: 503 });
    }

    const appUrl = getAppUrl();
    const checkout = await createPolarClient().checkouts.create({
      products: [productId],
      externalCustomerId: auth.user.id,
      customerEmail: auth.user.email,
      metadata: { user_id: auth.user.id },
      successUrl: `${appUrl}/billing?checkout=success&checkout_id={CHECKOUT_ID}`,
      returnUrl: `${appUrl}/billing`,
    });
    return NextResponse.json({ url: checkout.url });
  } catch (error) {
    console.error("Billing checkout error", error);
    return NextResponse.json({ error: "Could not start checkout" }, { status: 500 });
  }
}
