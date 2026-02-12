import express from "express";
import { createServer } from "node:http";
import cors from "cors";
import { toNodeHandler } from "better-auth/node";
import { postgraphile } from "postgraphile";
import { grafserv } from "grafserv/express/v4";
import { auth } from "./auth.js";
import preset from "./graphile.config.js";

const app = express();
const server = createServer(app);
const port = process.env.PORT || 3002;

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());

// BetterAuth routes
app.all("/api/auth/*splat", toNodeHandler(auth));

// /api/me — keep for frontend session check
app.get("/api/me", async (req, res) => {
  const session = await auth.api.getSession({
    headers: req.headers as any,
  });
  if (!session) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  res.json(session);
});

// PostGraphile (GraphQL)
const pgl = postgraphile(preset);
const serv = pgl.createServ(grafserv);

async function main() {
  await serv.addTo(app, server);

  server.listen(port, () => {
    console.log(`Auth server running on port ${port}`);
    console.log(`GraphiQL: http://localhost:${port}/graphiql`);
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
