import { Webhooks } from "@polar-sh/nextjs";
import { type NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "../../../lib/serverSupabase";

type SubscriptionData = {
  id: string;
  status: string;
  customerId?: string | null;
  productId?: string | null;
  externalCustomerId?: string | null;
  currentPeriodStart?: Date | string | null;
  currentPeriodEnd?: Date | string | null;
  cancelAtPeriodEnd?: boolean;
  canceledAt?: Date | string | null;
  endedAt?: Date | string | null;
  metadata?: Record<string, unknown>;
};

function asIso(value: Date | string | null | undefined) {
  if (!value) return null;
  return value instanceof Date ? value.toISOString() : value;
}

const polarWebhook = Webhooks({
  webhookSecret: process.env.POLAR_WEBHOOK_SECRET || "",
  onPayload: async (payload) => {
    if (!payload.type.startsWith("subscription.")) return;

    const subscription = payload.data as SubscriptionData;
    const configuredProductId = process.env.POLAR_PRODUCT_ID;
    if (configuredProductId && subscription.productId !== configuredProductId) return;

    const service = createServiceClient();
    const eventId = `${payload.type}:${subscription.id}:${asIso(payload.timestamp)}`;
    const { data: existing } = await service
      .from("webhook_events")
      .select("processed_at")
      .eq("provider", "polar")
      .eq("event_id", eventId)
      .maybeSingle();
    if (existing?.processed_at) return;

    const { error: eventError } = await service.from("webhook_events").upsert({
      provider: "polar",
      event_id: eventId,
      event_name: payload.type,
      payload,
    });
    if (eventError) throw eventError;

    const metadataUserId = subscription.metadata?.user_id;
    const userId = subscription.externalCustomerId ||
      (typeof metadataUserId === "string" ? metadataUserId : null);
    if (!userId) throw new Error("Polar subscription is missing a Kuvlo user ID");

    const active = subscription.status === "active";
    const subscriptionRow = {
      user_id: userId,
      provider: "polar",
      provider_subscription_id: subscription.id,
      provider_customer_id: subscription.customerId || null,
      provider_product_id: subscription.productId || null,
      status: subscription.status,
      current_period_start: asIso(subscription.currentPeriodStart),
      current_period_end: asIso(subscription.currentPeriodEnd),
      cancel_at_period_end: subscription.cancelAtPeriodEnd || false,
      canceled_at: asIso(subscription.canceledAt),
      ended_at: asIso(subscription.endedAt),
      updated_at: new Date().toISOString(),
    };

    const { error: subscriptionError } = await service
      .from("subscriptions")
      .upsert(subscriptionRow, { onConflict: "provider,provider_subscription_id" });
    if (subscriptionError) throw subscriptionError;

    const { error: profileError } = await service.from("company_profiles").upsert(
      {
        user_id: userId,
        plan: active ? "pro" : "free",
        polar_customer_id: subscription.customerId || null,
        polar_subscription_id: subscription.id,
        polar_product_id: subscription.productId || null,
        subscription_status: subscription.status,
        subscription_renews_at: asIso(subscription.currentPeriodEnd),
        subscription_ends_at: asIso(subscription.endedAt),
      },
      { onConflict: "user_id" }
    );
    if (profileError) throw profileError;

    await service
      .from("webhook_events")
      .update({ processed_at: new Date().toISOString() })
      .eq("provider", "polar")
      .eq("event_id", eventId);
  },
});

export async function POST(request: NextRequest) {
  if (!process.env.POLAR_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Polar webhook is not configured" }, { status: 503 });
  }
  return polarWebhook(request);
}
