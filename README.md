# Concert Festival Finder

**Discover. Explore. Experience.**

A premium, modern concert & music festival discovery platform built as a portfolio-ready demo.

## Features

- **Smart Concert Discovery** – Search & filter by artist, city, genre, date, price
- **Featured & Trending** – Highlighted concerts and festivals
- **Artist Profiles** – Photos, bios, genres
- **Interactive Map** – Leaflet + OpenStreetMap dark tiles with event markers
- **Wishlist** – Save events (persisted in localStorage)
- **Live Countdown** – Real-time timer on event detail pages
- **Smart Festival Match** – Preference-based recommendations
- **Concert Budget Planner** – Estimate tickets + travel + lodging + food
- **Last-Minute Finder** – Events in the next 48 hours
- **Responsive Dark Luxury + Neon UI**

## Design

- Background: `#090A12`
- Secondary: `#17182A`
- Accents: Neon lavender `#B69AFF`, electric pink `#FF4F87`, teal `#25D6C0`
- Typography: Space Grotesk + Inter
- Glassmorphism navigation, smooth animations, cinematic hero

## How to Run

### Option 1 – Pure Frontend (recommended for quick demo)

No build step required.

1. Open the folder in any static server, or simply open `index.html` in a modern browser.
2. For best results (map + CORS-free images):

```bash
# Python
python -m http.server 5500

# or Node (npx)
npx serve .
```

Then visit `http://localhost:5500`.

### Option 2 – With a tiny Node backend (optional)

If you want an API endpoint structure for future Ticketmaster integration:

```bash
npm install express cors
node server.js
```

Then open `http://localhost:3000`.

## Using a Real API Key

1. Get a free key from [Ticketmaster Developer](https://developer.ticketmaster.com/).
2. Open `js/data.js`.
3. Set `EventAPI.apiKey = "YOUR_KEY_HERE";`
4. Replace the body of `getAllEvents()` / `searchEvents()` with real `fetch` calls to the Discovery API.

The current data layer is intentionally structured so you can swap the mock for live data without touching the UI.

## Project Structure

```
concert-festival-finder/
├── index.html          # Single-page app shell
├── css/styles.css      # Premium dark theme
├── js/
│   ├── data.js         # Sample events + EventAPI layer
│   └── app.js          # Routing, wishlist, planners, map
├── assets/             # (optional images)
├── data/               # (optional JSON dumps)
├── server.js           # Optional Express backend
└── README.md
```

## Signature Features (portfolio highlights)

1. **Smart Festival Match** – Genre + budget + location + timeframe → ranked recommendations
2. **Concert Budget Planner** – Realistic cost estimation (tickets, transport, stay, food)
3. **Live Countdown + Last-Minute** – Time-aware discovery

## Notes

- All event data is **demo / sample data** for portfolio demonstration.
- Ticket links point to official sites where possible; availability is not live.
- Wishlist survives page reloads via `localStorage`.
- Map uses free Carto dark basemap + Leaflet.

Built for portfolio & GitHub showcase.
