import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Stripe from "stripe";
import bodyParser from "body-parser";
import { handleStripeEvent } from "./webhookHandler.js";

dotenv.config();
const app = express();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Allow CORS from any origin in dev; in prod restrict to your client domain
app.use(cors({ origin: true }));

// We need raw body for webhook signature verification; set up a raw parser for webhook route
app.use((req, res, next) => {
  // capture raw body only for webhook route later; for other routes, parse JSON normally
  next();
});

// Standard JSON parser for API routes
app.use(express.json());

// ----- Dummy products (server-side source of truth) -----
const PRODUCTS = [
  { id: "p1", title: "Noise Wireless Earbuds", price: 1999, img: "https://via.placeholder.com/300x220?text=Earbuds" },
  { id: "p2", title: "Mechanical Keyboard",   price: 3499, img: "https://via.placeholder.com/300x220?text=Keyboard" },
  { id: "p3", title: "Gaming Mouse",          price: 1499, img: "https://via.placeholder.com/300x220?text=Mouse" },
  { id: "p4", title: "USB-C Charger 65W",     price: 2299, img: "https://via.placeholder.com/300x220?text=Charger" },
  { id: "p5", title: "Laptop Stand",          price: 1299, img: "https://via.placeholder.com/300x220?text=Stand" }
];

// ----- APIs -----
app.get("/api/products", (req, res) => {
  res.json(PRODUCTS);
});

// Body: { items: [{id: 'p1', qty: 2}, ...] }
app.post("/api/create-checkout-session", async (req, res) => {
  try {
    const { items } = req.body;
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "No items provided" });
    }

    const line_items = items.map(({ id, qty }) => {
      const prod = PRODUCTS.find(p => p.id === id);
      if (!prod) throw new Error(`Invalid product id: ${id}`);
      return {
        quantity: Math.max(1, parseInt(qty, 10) || 1),
        price_data: {
          currency: process.env.CURRENCY || "inr",
          unit_amount: prod.price * 100,
          product_data: {
            name: prod.title,
            images: [prod.img]
          }
        }
      };
    });

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      success_url: `${process.env.CLIENT_URL}?success=1`,
      cancel_url: `${process.env.CLIENT_URL}?canceled=1`,
      shipping_address_collection: { allowed_countries: ["IN", "US"] },
      billing_address_collection: "auto",
      allow_promotion_codes: true
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message || "Failed to create session" });
  }
});

// ----- Webhook endpoint (Stripe sends events here) -----
// We need raw body; configure body-parser.raw for this route only
app.post("/webhook", bodyParser.raw({ type: "*/*" }), (req, res) => {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || "";
  handleStripeEvent(req, res, stripe, webhookSecret);
});

// Health
app.get("/", (_req, res) => res.send("Mini E-Commerce API is running"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
