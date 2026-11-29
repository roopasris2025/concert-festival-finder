/**
 * Concert Festival Finder - Main Application Logic
 * Premium SPA with hash routing, localStorage wishlist, search, filters,
 * Smart Match, Budget Planner, Map, Countdown.
 */

(function () {
  "use strict";

  // ---------- State ----------
  let currentPage = "home";
  let mapInstance = null;
  let wishlist = JSON.parse(localStorage.getItem("cff_wishlist") || "[]");
  let countdownInterval = null;

  // ---------- Helpers ----------
  function $(sel, ctx = document) { return ctx.querySelector(sel); }
  function $$(sel, ctx = document) { return [...ctx.querySelectorAll(sel)]; }

  function formatDate(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
  }

  function formatTime(iso) {
    return new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  }

  function showToast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2800);
  }

  function saveWishlist() {
    localStorage.setItem("cff_wishlist", JSON.stringify(wishlist));
    updateBadge();
  }

  function updateBadge() {
    const badge = $("#wishlistBadge");
    if (badge) badge.textContent = wishlist.length;
  }

  function isWishlisted(id) {
    return wishlist.includes(id);
  }

  function toggleWishlist(id) {
    if (isWishlisted(id)) {
      wishlist = wishlist.filter(x => x !== id);
      showToast("Removed from wishlist");
    } else {
      wishlist.push(id);
      showToast("Saved to wishlist ♥");
    }
    saveWishlist();
    // Re-render current views that show hearts
    if (currentPage === "wishlist") renderWishlist();
    if (currentPage === "explore") renderExplore();
    if (currentPage === "home") renderHomeSections();
    if (currentPage === "event") renderEventDetail(id);
  }

  // ---------- Routing ----------
  function navigate(page, eventId = null) {
    currentPage = page;
    $$(".page").forEach(p => p.classList.remove("active"));
    const target = $(`#page-${page}`);
    if (target) target.classList.add("active");

    $$(".nav-link").forEach(l => {
      l.classList.toggle("active", l.dataset.page === page);
    });

    // Close mobile menu
    $("#navLinks")?.classList.remove("open");

    // Hide countdown unless on event detail
    if (page !== "event") {
      $("#countdownBar").style.display = "none";
      if (countdownInterval) clearInterval(countdownInterval);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });

    // Page-specific init
    switch (page) {
      case "home":
        renderHomeSections();
        break;
      case "explore":
        populateCityFilters();
        renderExplore();
        break;
      case "artists":
        renderArtists();
        break;
      case "festivals":
        renderFestivals();
        break;
      case "map":
        setTimeout(initMap, 100);
        break;
      case "wishlist":
        renderWishlist();
        break;
      case "planner":
        populatePlannerEvents();
        break;
      case "match":
        populateMatchCities();
        break;
      case "event":
        if (eventId) renderEventDetail(eventId);
        break;
    }

    // Update hash
    if (page === "event" && eventId) {
      history.replaceState(null, "", `#event/${eventId}`);
    } else {
      history.replaceState(null, "", `#${page}`);
    }
  }

  // ---------- Card Renderer ----------
  function createEventCard(ev) {
    const saved = isWishlisted(ev.id);
    const card = document.createElement("article");
    card.className = "event-card";
    card.innerHTML = `
      <div class="card-img" style="background-image:url('${ev.image}')">
        <span class="card-badge">${ev.type === "festival" ? "Festival" : "Concert"}</span>
        <button class="wishlist-btn ${saved ? "active" : ""}" data-id="${ev.id}" title="Save">♥</button>
      </div>
      <div class="card-body">
        <div class="card-date">${formatDate(ev.date)} · ${formatTime(ev.date)}</div>
        <h3>${ev.title}</h3>
        <div class="card-venue">${ev.venue} · ${ev.city}</div>
        <div class="card-meta">
          <span class="price">From $${ev.priceMin}</span>
          <span class="genre-tag">${ev.genre}</span>
        </div>
      </div>
    `;
    card.addEventListener("click", (e) => {
      if (e.target.closest(".wishlist-btn")) {
        e.stopPropagation();
        toggleWishlist(ev.id);
        e.target.closest(".wishlist-btn").classList.toggle("active");
        return;
      }
      navigate("event", ev.id);
    });
    return card;
  }

  // ---------- Home ----------
  async function renderHomeSections() {
    const featured = await EventAPI.getFeatured(6);
    const festivals = await EventAPI.getFestivals(4);
    const artists = EventAPI.getArtists().slice(0, 8);

    const featEl = $("#featuredEvents");
    featEl.innerHTML = "";
    featured.forEach(ev => featEl.appendChild(createEventCard(ev)));

    const festEl = $("#trendingFestivals");
    festEl.innerHTML = "";
    festivals.forEach(ev => festEl.appendChild(createEventCard(ev)));

    const artEl = $("#popularArtists");
    artEl.innerHTML = "";
    artists.forEach(a => {
      const div = document.createElement("div");
      div.className = "artist-card";
      div.innerHTML = `
        <div class="avatar" style="background-image:url('${a.image}')"></div>
        <h4>${a.name}</h4>
        <p>${a.genre}</p>
      `;
      div.addEventListener("click", () => navigate("artists"));
      artEl.appendChild(div);
    });

    // Genre pills
    const genres = ["Rock", "Pop", "EDM", "Hip-Hop", "Jazz", "Classical", "Indie", "Bollywood"];
    const pills = $("#genrePills");
    pills.innerHTML = "";
    genres.forEach(g => {
      const btn = document.createElement("button");
      btn.className = "genre-pill";
      btn.textContent = g;
      btn.addEventListener("click", () => {
        navigate("explore");
        setTimeout(() => {
          $("#filterGenre").value = g;
          renderExplore();
        }, 50);
      });
      pills.appendChild(btn);
    });

    // Stats
    const all = await EventAPI.getAllEvents();
    $("#statEvents").textContent = all.length + "+";
    $("#statArtists").textContent = EventAPI.getArtists().length + "+";
    $("#statCities").textContent = EventAPI.getCities().length + "+";
  }

  // ---------- Explore ----------
  function populateCityFilters() {
    const cities = EventAPI.getCities();
    const sel = $("#filterCity");
    const current = sel.value;
    sel.innerHTML = '<option value="">All Cities</option>';
    cities.forEach(c => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      sel.appendChild(opt);
    });
    sel.value = current;
  }

  async function renderExplore() {
    const query = $("#searchInput")?.value || "";
    const genre = $("#filterGenre")?.value || "";
    const city = $("#filterCity")?.value || "";
    const sort = $("#filterSort")?.value || "date";

    const results = await EventAPI.searchEvents({ query, genre, city, sort });
    const grid = $("#exploreEvents");
    const empty = $("#exploreEmpty");
    grid.innerHTML = "";

    if (results.length === 0) {
      empty.style.display = "block";
      $("#resultsCount").textContent = "0";
      return;
    }
    empty.style.display = "none";
    $("#resultsCount").textContent = results.length;
    results.forEach(ev => grid.appendChild(createEventCard(ev)));
  }

  // ---------- Event Detail ----------
  async function renderEventDetail(id) {
    const ev = await EventAPI.getEventById(id);
    if (!ev) {
      $("#eventDetail").innerHTML = "<p>Event not found.</p>";
      return;
    }

    const saved = isWishlisted(ev.id);
    const detail = $("#eventDetail");
    detail.innerHTML = `
      <div class="detail-hero" style="background-image:url('${ev.image}')"></div>
      <div class="detail-content">
        <span class="genre-tag" style="display:inline-block;margin-bottom:0.75rem;">${ev.genre} · ${ev.type}</span>
        <h1>${ev.title}</h1>
        <p style="color:var(--text-muted);font-size:1.1rem;">${ev.artist}</p>
        <div class="detail-meta">
          <div><strong>Date</strong>${formatDate(ev.date)}</div>
          <div><strong>Time</strong>${formatTime(ev.date)}</div>
          <div><strong>Venue</strong>${ev.venue}</div>
          <div><strong>Location</strong>${ev.city}, ${ev.country}</div>
        </div>
        <p class="detail-desc">${ev.description}</p>
        <div class="ticket-box">
          <h3 style="margin-bottom:0.75rem;">Ticket Categories</h3>
          ${ev.tickets.map(t => `
            <div class="ticket-row">
              <span>${t.name}</span>
              <span style="color:var(--accent-teal);font-weight:600;">$${t.price}</span>
            </div>
          `).join("")}
        </div>
        <div class="detail-actions">
          <a href="${ev.ticketUrl}" target="_blank" rel="noopener" class="btn-primary">Get Official Tickets</a>
          <button class="btn-secondary" id="detailWishlist">${saved ? "♥ Saved" : "♡ Save to Wishlist"}</button>
          <button class="btn-secondary" data-page="explore">← Back to Explore</button>
        </div>
      </div>
    `;

    $("#detailWishlist")?.addEventListener("click", () => {
      toggleWishlist(ev.id);
      renderEventDetail(ev.id);
    });

    // Live countdown
    startCountdown(ev.date, ev.title);
  }

  function startCountdown(dateIso, title) {
    const bar = $("#countdownBar");
    const timerEl = $("#countdownTimer");
    const label = $("#countdownLabel");
    label.textContent = `${title} starts in`;
    bar.style.display = "flex";

    function update() {
      const now = Date.now();
      const target = new Date(dateIso).getTime();
      let diff = target - now;
      if (diff <= 0) {
        timerEl.textContent = "Live now!";
        clearInterval(countdownInterval);
        return;
      }
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      diff -= d * 1000 * 60 * 60 * 24;
      const h = Math.floor(diff / (1000 * 60 * 60));
      diff -= h * 1000 * 60 * 60;
      const m = Math.floor(diff / (1000 * 60));
      diff -= m * 1000 * 60;
      const s = Math.floor(diff / 1000);
      timerEl.textContent = `${d}d ${h}h ${m}m ${s}s`;
    }
    update();
    if (countdownInterval) clearInterval(countdownInterval);
    countdownInterval = setInterval(update, 1000);
  }

  // ---------- Artists ----------
  function renderArtists() {
    const artists = EventAPI.getArtists();
    const grid = $("#artistsGrid");
    grid.innerHTML = "";
    artists.forEach(a => {
      const card = document.createElement("div");
      card.className = "artist-full";
      card.innerHTML = `
        <div class="avatar" style="background-image:url('${a.image}')"></div>
        <h3>${a.name}</h3>
        <p style="color:var(--accent);margin:0.35rem 0;">${a.genre}</p>
        <p style="font-size:0.85rem;color:var(--text-muted);">${a.bio}</p>
      `;
      grid.appendChild(card);
    });
  }

  // ---------- Festivals ----------
  async function renderFestivals() {
    const festivals = await EventAPI.getFestivals(20);
    const grid = $("#festivalsGrid");
    grid.innerHTML = "";
    festivals.forEach(ev => grid.appendChild(createEventCard(ev)));
  }

  // ---------- Map ----------
  async function initMap() {
    const container = $("#map");
    if (!container) return;

    if (mapInstance) {
      mapInstance.remove();
      mapInstance = null;
    }

    mapInstance = L.map("map").setView([30, 0], 2);
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      maxZoom: 18
    }).addTo(mapInstance);

    const events = await EventAPI.getAllEvents();
    const list = $("#mapEventsList");
    list.innerHTML = "";

    events.forEach(ev => {
      if (!ev.lat || !ev.lng) return;
      const marker = L.marker([ev.lat, ev.lng]).addTo(mapInstance);
      marker.bindPopup(`
        <strong style="color:#111">${ev.title}</strong><br>
        ${ev.venue}, ${ev.city}<br>
        ${formatDate(ev.date)}
      `);
      marker.on("click", () => navigate("event", ev.id));

      const mini = document.createElement("div");
      mini.className = "event-card";
      mini.style.cursor = "pointer";
      mini.innerHTML = `
        <div class="card-body" style="padding:1rem;">
          <div class="card-date">${formatDate(ev.date)}</div>
          <h3 style="font-size:0.95rem;">${ev.title}</h3>
          <div class="card-venue">${ev.city}</div>
        </div>
      `;
      mini.addEventListener("click", () => {
        mapInstance.setView([ev.lat, ev.lng], 12);
        navigate("event", ev.id);
      });
      list.appendChild(mini);
    });
  }

  // ---------- Wishlist ----------
  async function renderWishlist() {
    const grid = $("#wishlistEvents");
    const empty = $("#wishlistEmpty");
    grid.innerHTML = "";

    if (wishlist.length === 0) {
      empty.style.display = "block";
      return;
    }
    empty.style.display = "none";

    const all = await EventAPI.getAllEvents();
    const saved = all.filter(e => wishlist.includes(e.id));
    saved.forEach(ev => grid.appendChild(createEventCard(ev)));
  }

  // ---------- Budget Planner ----------
  async function populatePlannerEvents() {
    const events = await EventAPI.getAllEvents();
    const sel = $("#plannerEvent");
    sel.innerHTML = "";
    events.forEach(ev => {
      const opt = document.createElement("option");
      opt.value = ev.id;
      opt.textContent = `${ev.title} — ${ev.city} (from $${ev.priceMin})`;
      sel.appendChild(opt);
    });
  }

  async function calculateBudget() {
    const eventId = $("#plannerEvent").value;
    const ticketType = $("#plannerTicket").value;
    const numTickets = parseInt($("#plannerTickets").value) || 1;
    const distance = parseFloat($("#plannerDistance").value) || 0;
    const transport = $("#plannerTransport").value;
    const nights = parseInt($("#plannerNights").value) || 0;
    const foodPerDay = parseFloat($("#plannerFood").value) || 0;

    const ev = await EventAPI.getEventById(eventId);
    if (!ev) return;

    // Ticket price estimation by category
    let ticketPrice = ev.priceMin;
    if (ticketType === "vip") ticketPrice = ev.tickets.find(t => /vip/i.test(t.name))?.price || ev.priceMax * 0.8;
    else if (ticketType === "premium") ticketPrice = ev.priceMax;
    else ticketPrice = ev.tickets[0]?.price || ev.priceMin;

    const ticketsTotal = ticketPrice * numTickets;

    // Transport rough estimates
    let transportCost = 0;
    if (transport === "car") transportCost = distance * 0.25 * 2; // round trip approx
    else if (transport === "train") transportCost = distance * 0.15 * 2;
    else if (transport === "flight") transportCost = Math.max(150, distance * 0.4) * numTickets;
    else transportCost = 0;

    // Accommodation
    const lodgingPerNight = 120;
    const lodging = nights * lodgingPerNight * Math.ceil(numTickets / 2);

    // Food
    const food = foodPerDay * (nights + 1) * numTickets;

    // Misc
    const misc = 25 * numTickets;

    const total = Math.round(ticketsTotal + transportCost + lodging + food + misc);

    $("#budgetTotal").textContent = `$${total.toLocaleString()}`;
    $("#budgetBreakdown").innerHTML = `
      <li><span>Tickets (${numTickets}× $${Math.round(ticketPrice)})</span><span>$${Math.round(ticketsTotal)}</span></li>
      <li><span>Transport (${transport})</span><span>$${Math.round(transportCost)}</span></li>
      <li><span>Accommodation (${nights} nights)</span><span>$${Math.round(lodging)}</span></li>
      <li><span>Food & drinks</span><span>$${Math.round(food)}</span></li>
      <li><span>Misc / souvenirs</span><span>$${misc}</span></li>
    `;
    showToast("Budget calculated");
  }

  // ---------- Smart Match ----------
  function populateMatchCities() {
    const cities = EventAPI.getCities();
    const sel = $("#matchCity");
    sel.innerHTML = '<option value="">Any Location</option>';
    cities.forEach(c => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      sel.appendChild(opt);
    });
  }

  async function runSmartMatch() {
    const genres = $$("#matchGenres input:checked").map(i => i.value);
    const city = $("#matchCity").value;
    const budget = parseFloat($("#matchBudget").value) || 9999;
    const when = $("#matchWhen").value;

    const results = await EventAPI.smartMatch({ genres, city, budget, when });
    const grid = $("#matchResults");
    const empty = $("#matchEmpty");
    grid.innerHTML = "";

    if (results.length === 0) {
      empty.style.display = "block";
      return;
    }
    empty.style.display = "none";
    results.forEach(ev => grid.appendChild(createEventCard(ev)));
    showToast(`Found ${results.length} matching event${results.length > 1 ? "s" : ""}`);
  }

  // ---------- Event Listeners ----------
  function bindEvents() {
    // Nav links
    document.body.addEventListener("click", (e) => {
      const link = e.target.closest("[data-page]");
      if (link) {
        e.preventDefault();
        navigate(link.dataset.page);
      }
    });

    // Mobile menu
    $("#menuToggle")?.addEventListener("click", () => {
      $("#navLinks").classList.toggle("open");
    });

    // Hero search
    $("#heroSearchBtn")?.addEventListener("click", () => {
      const q = $("#heroSearch").value;
      const g = $("#heroGenre").value;
      navigate("explore");
      setTimeout(() => {
        if (q) $("#searchInput").value = q;
        if (g) $("#filterGenre").value = g;
        renderExplore();
      }, 50);
    });

    // Explore filters
    ["searchInput", "filterGenre", "filterCity", "filterSort"].forEach(id => {
      $(`#${id}`)?.addEventListener("input", () => renderExplore());
      $(`#${id}`)?.addEventListener("change", () => renderExplore());
    });
    $("#clearFilters")?.addEventListener("click", () => {
      $("#searchInput").value = "";
      $("#filterGenre").value = "";
      $("#filterCity").value = "";
      $("#filterSort").value = "date";
      renderExplore();
    });

    // Budget
    $("#calcBudget")?.addEventListener("click", calculateBudget);

    // Smart Match
    $("#runMatch")?.addEventListener("click", runSmartMatch);

    // Navbar scroll effect
    window.addEventListener("scroll", () => {
      $("#navbar")?.classList.toggle("scrolled", window.scrollY > 40);
    });

    // Hash routing on load / change
    window.addEventListener("hashchange", handleHash);
  }

  function handleHash() {
    const hash = location.hash.slice(1) || "home";
    if (hash.startsWith("event/")) {
      const id = hash.split("/")[1];
      navigate("event", id);
    } else {
      navigate(hash);
    }
  }

  // ---------- Init ----------
  function init() {
    bindEvents();
    updateBadge();
    handleHash();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
