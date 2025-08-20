// Placeholder for Shopify webhook (subscriptions, billing events)
// TODO: verify HMAC using SHOPIFY_SHARED_SECRET and map events to subscription status
export async function POST(request: Request) {
  const body = await request.text();
  // Verify HMAC here and update DB accordingly
  console.log('Received Shopify webhook (demo):', body.slice(0, 200));
  return new Response('ok', { status: 200 });
}
