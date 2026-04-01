import { Hono } from "hono";
import googleRouter from "./google";
import githubRouter from "./github";
import { isDev } from "@/lib/utils";
import { requireAuth, getSessionUser } from "@/middlewares";
import { getUserByEmail } from "@/services/auth-service";

const authRouter = new Hono();

authRouter.onError((err, c) => {
  console.error("Auth error:", err);
  return c.json(
    {
      error: err.message,
      ...(isDev() && { stack: err.stack }),
    },
    500,
  );
});

// Session check endpoint — returns the current user or 401.
// Does NOT trigger an OAuth redirect. Safe to call from the frontend.
authRouter.get("/me", requireAuth, async (c) => {
  const session = getSessionUser(c);

  const user = await getUserByEmail(session.email);
  if (!user) {
    return c.json({ error: "User not found" }, 404);
  }

  return c.json({
    user,
    session: {
      email: session.email,
      sub: session.sub,
      provider: session.provider,
    },
  });
});

authRouter.route("/google", googleRouter);
authRouter.route("/github", githubRouter);

authRouter.get("/", (c) => {
  return c.json({
    available_provider: ["/github", "/google"],
  });
});

export default authRouter;
