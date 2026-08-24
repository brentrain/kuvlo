# Polar subscription setup

Kuvlo uses Polar for its $29/month Pro subscription. Stripe Connect remains in
place separately so Kuvlo customers can receive invoice payments.

## Polar dashboard

1. Create a recurring product named `Kuvlo Pro` with a monthly price of `$29`.
2. Copy its product ID into `POLAR_PRODUCT_ID`.
3. Create an organization access token with checkout, customer-session, and
   customer read/write scopes. Save it as `POLAR_ACCESS_TOKEN`.
4. Add a webhook endpoint at `https://kuvlo.io/api/webhooks/polar` and subscribe
   to `subscription.created`, `subscription.updated`, `subscription.active`,
   `subscription.canceled`, `subscription.uncanceled`, `subscription.past_due`,
   and `subscription.revoked`.
5. Save the endpoint signing secret as `POLAR_WEBHOOK_SECRET`.

Use Polar Sandbox first with `POLAR_SERVER=sandbox`. Sandbox and production use
different products, tokens, IDs, customers, and webhook endpoints. In Vercel,
use sandbox values only for Preview and production values for Production. Set
`NEXT_PUBLIC_APP_URL` to the matching public deployment URL.

## Supabase

Run `ADD_POLAR_SUBSCRIPTIONS.sql` in the Supabase SQL Editor after the existing
free-plan and payment-backend migrations. The webhook uses the service-role key
to write verified subscription state. Signed-in users can only read their own
subscription row.

Only a Polar subscription whose status is exactly `active` sets the Kuvlo plan
to `pro`. Created/incomplete, past-due, canceled/revoked, and unpaid states do
not grant paid access. A scheduled end-of-period cancellation remains active
until Polar changes the subscription status at the end of the paid period.

