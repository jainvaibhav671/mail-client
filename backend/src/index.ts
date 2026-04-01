import { Hono } from "hono";
import apiRouter from "./routes";
import { cors } from "hono/cors";
import { csrf } from "hono/csrf";
import { logger } from "hono/logger";
import { requestId } from "hono/request-id";
import { trimTrailingSlash } from "hono/trailing-slash";
import getEnvVar from "./lib/env";
import { log } from "./lib/utils";

const app = new Hono();

app.use("*", requestId());
app.use(
  "/*",
  cors({
    allowHeaders: ["*"],
    origin: getEnvVar().web_base_url,
    credentials: true,
  }),
);

app.use(trimTrailingSlash());
app.use(logger(log));

// Non development middlewares
if (getEnvVar().env !== "development") {
  app.use(
    csrf({
      origin: getEnvVar().web_base_url,
      secFetchSite: "same-origin",
    }),
  );
}
app.route("/api/v1", apiRouter);

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

export default app;
