import express from "express";
import cors from "cors";
import pg from "pg";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./auth.js";

const app = express();
const port = process.env.PORT || 3002;
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());

app.all("/api/auth/*splat", toNodeHandler(auth));

// Helper: get session or return 401
async function requireSession(req: express.Request, res: express.Response) {
  const session = await auth.api.getSession({
    headers: req.headers as any,
  });
  if (!session) {
    res.status(401).json({ error: "Unauthorized" });
    return null;
  }
  return session;
}

app.get("/api/me", async (req, res) => {
  const session = await requireSession(req, res);
  if (!session) return;
  res.json(session);
});

// --- Notes API ---

app.get("/api/notes", async (req, res) => {
  const session = await requireSession(req, res);
  if (!session) return;
  const result = await pool.query(
    'SELECT * FROM "note" WHERE "userId" = $1 ORDER BY "createdAt" DESC',
    [session.user.id]
  );
  res.json(result.rows);
});

app.post("/api/notes", async (req, res) => {
  const session = await requireSession(req, res);
  if (!session) return;
  const { title, content } = req.body;
  const result = await pool.query(
    'INSERT INTO "note" (id, title, content, "userId") VALUES (gen_random_uuid(), $1, $2, $3) RETURNING *',
    [title, content || "", session.user.id]
  );
  res.json(result.rows[0]);
});

app.delete("/api/notes/:id", async (req, res) => {
  const session = await requireSession(req, res);
  if (!session) return;
  await pool.query(
    'DELETE FROM "note" WHERE id = $1 AND "userId" = $2',
    [req.params.id, session.user.id]
  );
  res.json({ ok: true });
});

app.listen(port, () => {
  console.log(`Auth server running on port ${port}`);
});
