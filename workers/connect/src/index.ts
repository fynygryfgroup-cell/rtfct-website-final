import { Hono } from "hono";
import type { AppBindings } from "./env";
import { modules } from "./modules/registry";

const app = new Hono<AppBindings>();

// Every response identifies the serving sovereign node (RFT-98 design constraint).
app.use("*", async (c, next) => {
  await next();
  c.header("X-RTFCT-Sovereign-Node", c.env.SOVEREIGN_NODE ?? "unknown");
});

// Service root.
app.get("/", (c) =>
  c.json({
    service: "rtfct-connect",
    status: "ok",
    node: c.env.SOVEREIGN_NODE ?? "unknown",
    modules: modules.map((m) => ({
      name: m.name,
      prefix: m.prefix,
      integrated: false,
    })),
    docs: "/docs",
  })
);

// Aggregate liveness — reports each module's mount + integration state.
app.get("/health", (c) =>
  c.json({
    service: "rtfct-connect",
    status: "ok",
    node: c.env.SOVEREIGN_NODE ?? "unknown",
    modules: modules.map((m) => ({
      name: m.name,
      prefix: m.prefix,
      integrated: false,
    })),
  })
);

// Machine-readable API surface. Expanded per module during Phase B integration.
app.get("/openapi.json", (c) =>
  c.json({
    openapi: "3.1.0",
    info: {
      title: "RTFCT Connect",
      version: "0.1.0",
      description:
        "Unified sovereign Connect service (RFT-98). Module routes are stubbed until Phase B integration.",
    },
    servers: [{ url: "https://connect.exfct.com" }],
    paths: {
      "/health": {
        get: {
          summary: "Service + module health",
          responses: { "200": { description: "OK" } },
        },
      },
      ...Object.fromEntries(
        modules.map((m) => [
          `${m.prefix}/health`,
          {
            get: {
              summary: `${m.name} module health`,
              responses: { "200": { description: "OK" } },
            },
          },
        ])
      ),
    },
  })
);

// Minimal Swagger UI shell (loaded from CDN) reading /openapi.json.
app.get("/docs", (c) =>
  c.html(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>RTFCT Connect — API Docs</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui.css" />
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui-bundle.js" crossorigin></script>
    <script>
      window.ui = SwaggerUIBundle({ url: "/openapi.json", dom_id: "#swagger-ui" });
    </script>
  </body>
</html>`)
);

// Mount every module under its fixed prefix.
for (const m of modules) {
  app.route(m.prefix, m.router);
}

// JSON 404 / error handlers.
app.notFound((c) => c.json({ error: "not_found", path: c.req.path }, 404));
app.onError((err, c) =>
  c.json({ error: "internal_error", detail: err.message }, 500)
);

export default app;
