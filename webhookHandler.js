// helper to handle stripe webhook events (minimal)
export function handleStripeEvent(req, res, stripe, webhookSecret) {
  const buf = req.rawBody; // server.js sets rawBody
  if (webhookSecret) {
    let event;
    try {
      event = stripe.webhooks.constructEvent(buf, req.headers['stripe-signature'], webhookSecret);
    } catch (err) {
      console.error("⚠️  Webhook signature verification failed.", err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }
    // Process verified event
    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      console.log("✅ Checkout session completed:", session.id, "customer:", session.customer_details?.email);
      // TODO: mark order paid, send email, etc.
    }
    return res.json({ received: true });
  } else {
    // No webhook secret provided — best-effort parse (not verified) — dev only
    try {
      const event = JSON.parse(buf.toString());
      console.log("Webhook (no signature verification) event:", event.type);
      return res.json({ received: true });
    } catch (err) {
      console.error("Failed to parse webhook body:", err);
      return res.status(400).send("Bad webhook payload");
    }
  }
}
