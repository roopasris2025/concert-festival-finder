/**
 * Optional lightweight backend for Concert Festival Finder
 * Serves static files + provides a simple /api/events endpoint
 * so the frontend can later switch to real API responses.
 *
 * Usage:
 *   npm install express cors
 *   node server.js
 */

const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Demo events (same shape as js/data.js – in production load from DB or Ticketmaster)
const DEMO = require("./js/data-server.json") || [];

// Fallback: if JSON not present, return a minimal set
app.get("/api/events", (req, res) => {
  const { q, genre, city, sort } = req.query;
  let results = Array.isArray(DEMO) && DEMO.length ? DEMO : [
    {
      id: "ev-001",
      title: "Sample Concert",
      artist: "Demo Artist",
      genre: "Rock",
      date: new Date(Date.now() + 7 * 86400000).toISOString(),
      venue: "Demo Venue",
      city: "New York",
      country: "USA",
      lat: 40.75,
      lng: -73.99,
      priceMin: 50,
      priceMax: 200,
      tickets: [{ name: "GA", price: 50 }],
      image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800",
      description: "Demo event",
      popularity: 80,
      type: "concert",
      ticketUrl: "#"
    }
  ];

  if (q) {
    const lower = q.toLowerCase();
    results = results.filter(
      (e) =>
        e.title.toLowerCase().includes(lower) ||
        e.artist.toLowerCase().includes(lower) ||
        e.city.toLowerCase().includes(lower)
    );
  }
  if (genre) results = results.filter((e) => e.genre === genre);
  if (city) results = results.filter((e) => e.city === city);

  if (sort === "popularity") results.sort((a, b) => b.popularity - a.popularity);
  else if (sort === "price-low") results.sort((a, b) => a.priceMin - b.priceMin);
  else results.sort((a, b) => new Date(a.date) - new Date(b.date));

  res.json({ count: results.length, events: results });
});

app.get("/api/health", (_, res) => res.json({ status: "ok", message: "Concert Festival Finder API" }));

app.get("*", (_, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`\n  ♪ Concert Festival Finder running at http://localhost:${PORT}\n`);
  console.log("  Open the URL above to use the app.");
  console.log("  API: GET /api/events?q=&genre=&city=&sort=\n");
});
