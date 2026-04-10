import { toNodeHandler } from "better-auth/node";
import cors from "cors";
import express, { Application } from "express";
import type { Auth } from "./config/auth.js";
import { env } from "./config/env.js";
import { errorMiddleware } from "./common/middleware/error.middleware.js";
import { generalRateLimiter } from "./common/middleware/rateLimiter.middleware.js";
import { authApiRouter } from "./modules/auth/auth.routes.js";
import { usersRouter } from "./modules/user/users.routes.js";
import { tenantsRouter } from "./modules/tenant/tenant.routes.js";
import { subscriptionRouter } from "./modules/subscription/subscription.routes.js";
import { SubscriptionController } from "./modules/subscription/subscription.controller.js";

export function createApp(auth: Auth): Application {
  const app = express();

  app.use(
    cors({
      origin: env.FRONTEND_URL,
      credentials: true, // required for Better Auth session cookies
    }),
  );

  /**
   * Better Auth handler — must be mounted BEFORE express.json().
   * It consumes the raw request body for some routes (e.g. One Tap callback).
   */
  app.all("/api/auth/*", toNodeHandler(auth));

  /**
   * Stripe webhook — must receive the raw body before express.json() parses it.
   */
  app.post(
    "/api/webhooks/stripe",
    express.raw({ type: "application/json" }),
    SubscriptionController.handleWebhook,
  );

  app.use(express.json());
  app.use(generalRateLimiter);

  // ── Health check ────────────────────────────────────────────────────────────
  app.get("/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // ── API routes ──────────────────────────────────────────────────────────────
  // /api/profile, /api/sessions, /api/sessions/revoke, /api/sessions/revoke-others
  app.use("/api", authApiRouter);

  // /api/users, /api/admin, /api/stats
  app.use("/api", usersRouter);

  // /api/tenants
  app.use("/api/tenants", tenantsRouter);

  // /api/subscription
  app.use("/api/subscription", subscriptionRouter);

  // ── Global error handler (must be last) ────────────────────────────────────
  app.use(errorMiddleware);

  return app;
}
