import { Hono } from "hono";
import { nanoid } from "nanoid";
import { HomePage } from "./views/HomePage";
import { DashboardPage } from "./views/DashboardPage";
import { StatsPage } from "./views/StatsPage";

const app = new Hono<{ Bindings: CloudflareBindings }>();

const RESERVED_SLUGS = new Set(["dashboard", "stats", "shorten"]);
const SLUG_REGEX = /^[a-z0-9-]{3,32}$/;

app.post("/shorten", async (c) => {
  const body = await c.req.json();
  const slug = body.slug ?? nanoid(7);
  const url = body.url;

  if (!url) {
    return c.text("Missing URL", 400);
  }

  if (body.slug) {
    if (!SLUG_REGEX.test(body.slug)) {
      return c.json({ error: "Slug must be 3-32 chars (a-z, 0-9, -)" }, 400);
    }
    if (RESERVED_SLUGS.has(body.slug)) {
      return c.text("Slug is reserved", 400);
    }
  }

  const existing = await c.env.DB.prepare(
    `
    SELECT slug FROM links 
    WHERE slug = ?
    `
  ).bind(slug).first();

  if (existing) {
    return c.json({ error: "Slug already taken" }, 409);
  }

  try {
    await c.env.DB.prepare(
      `
      INSERT INTO links (slug, url) VALUES (?, ?)
      `
    ).bind(slug, url).run();

    await c.env.URLS.put(slug, url);

    const baseUrl = new URL(c.req.url).origin;
    return c.json({ slug, shortUrl: `${baseUrl}/${slug}` });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (message.includes("UNIQUE") || message.includes("PRIMARY KEY")) {
      return c.json({ error: "Slug already exists" }, 409);
    }
    throw error;
  }
});

app.get("/", (c) => c.html(<HomePage />));

app.get("/js/*", (c) => c.env.ASSETS.fetch(c.req.raw));

app.get("/css/*", (c) => c.env.ASSETS.fetch(c.req.raw));

app.get("/dashboard", async (c) => {
  const baseUrl = new URL(c.req.url).origin;

  const result = await c.env.DB.prepare(
    `
    SELECT
      l.slug,
      l.url,
      COUNT(c.id) AS clicks
    FROM links l
    LEFT JOIN clicks c ON c.slug = l.slug
    GROUP BY l.slug, l.url
    ORDER BY l.rowid DESC
    `
  ).all();

  const rows = result.results as { slug: string; url: string; clicks: number; }[];

  const totalClicks = await c.env.DB.prepare(
    `
    SELECT COUNT(*) AS total 
    FROM clicks
    `
  ).first<{ total: number }>();

  return c.html(
    <DashboardPage
      baseUrl={baseUrl}
      rows={rows}
      totalLinks={rows.length}
      totalClicks={totalClicks?.total ?? 0}
    />
  );
});

app.get("/api/stats", async (c) => {
  const result = await c.env.DB.prepare(
    `
    SELECT l.slug, COUNT(c.id) AS clicks
    FROM links l
    LEFT JOIN clicks c ON c.slug = l.slug
    GROUP BY l.slug
    `
  ).all();

  const rows = result.results as { slug: string; clicks: number }[];

  const totalClicks = await c.env.DB.prepare(
    `
    SELECT COUNT(*) AS total 
    FROM clicks
    `
  ).first<{ total: number }>();

  return c.json({
    totalClicks: totalClicks?.total ?? 0,
    totalLinks: rows.length,
    rows,
  });
});

app.get("/api/stats/:slug", async (c) => {
  const slug = c.req.param("slug");

  const result = await c.env.DB.prepare(
    `
    SELECT COUNT(*) AS clicks 
    FROM clicks 
    WHERE slug = ?
    `
  ).bind(slug).first<{ clicks: number }>();

  return c.json({ slug, clicks: result?.clicks ?? 0 });
});

app.get("/stats/:slug", async (c) => {
  const slug = c.req.param("slug");
  const baseUrl = new URL(c.req.url).origin;

  const link = await c.env.DB.prepare(
    `
    SELECT url FROM links 
    WHERE slug = ?
    `
  ).bind(slug).first<{ url: string }>();

  if (!link) {
    return c.text("Not found", 404);
  }

  const result = await c.env.DB.prepare(
    `
    SELECT COUNT(*) AS clicks 
    FROM clicks 
    WHERE slug = ?
    `
  ).bind(slug).first<{ clicks: number }>();

  const clicks = result?.clicks ?? 0;

  return c.html(
    <StatsPage
      slug={slug}
      url={link.url}
      clicks={clicks}
      baseUrl={baseUrl}
    />
  );
});

app.delete("/links/:slug", async (c) => {
  const slug = c.req.param("slug");

  const row = await c.env.DB.prepare(
    `
    SELECT slug FROM links 
    WHERE slug = ?
    `
  ).bind(slug).first();

  if (!row) {
    return c.json({ error: "Not found" }, 404);
  }

  await c.env.DB.prepare("DELETE FROM links WHERE slug = ?").bind(slug).run();
  await c.env.DB.prepare("DELETE FROM clicks WHERE slug = ?").bind(slug).run();
  await c.env.URLS.delete(slug);

  return c.json({ ok: true });
});

app.get("/:slug", async (c) => {
  const slug = c.req.param("slug");

  const url = await c.env.URLS.get(slug);

  if (!url) {
    return c.text("Not found", 404);
  }

  await c.env.DB.prepare(
    `
    INSERT INTO clicks (slug) VALUES (?)
    `
  ).bind(slug).run();

  return Response.redirect(url, 302);
});

export default app;
