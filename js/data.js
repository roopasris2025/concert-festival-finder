/**
 * Concert Festival Finder - Demo Event Data
 * Replace with live API (Ticketmaster Discovery API etc.) using your API key.
 * Structure mirrors common event APIs so swapping is straightforward.
 */

const DEMO_EVENTS = [
  {
    id: "ev-001",
    title: "Arctic Monkeys World Tour",
    artist: "Arctic Monkeys",
    genre: "Rock",
    date: "2026-12-15T20:00:00",
    venue: "Madison Square Garden",
    city: "New York",
    country: "USA",
    lat: 40.7505,
    lng: -73.9934,
    priceMin: 85,
    priceMax: 350,
    tickets: [
      { name: "General Admission", price: 85 },
      { name: "Reserved Seating", price: 145 },
      { name: "VIP Package", price: 350 }
    ],
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80",
    description: "Experience the legendary Arctic Monkeys live on their highly anticipated world tour. Expect anthems from their entire catalog in an electrifying arena setting.",
    popularity: 98,
    type: "concert",
    ticketUrl: "https://www.ticketmaster.com"
  },
  {
    id: "ev-002",
    title: "Tomorrowland 2027",
    artist: "Various Artists",
    genre: "EDM",
    date: "2027-07-16T14:00:00",
    venue: "De Schorre",
    city: "Boom",
    country: "Belgium",
    lat: 51.0895,
    lng: 4.3667,
    priceMin: 320,
    priceMax: 890,
    tickets: [
      { name: "Full Madness Pass", price: 320 },
      { name: "Comfort Pass", price: 520 },
      { name: "VIP Magnificence", price: 890 }
    ],
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80",
    description: "The world's most iconic electronic music festival returns with mind-blowing stages, legendary DJs and pure magic in the Kingdom of Tomorrowland.",
    popularity: 100,
    type: "festival",
    ticketUrl: "https://www.tomorrowland.com"
  },
  {
    id: "ev-003",
    title: "Taylor Swift | The Eras Tour",
    artist: "Taylor Swift",
    genre: "Pop",
    date: "2026-12-05T19:30:00",
    venue: "SoFi Stadium",
    city: "Los Angeles",
    country: "USA",
    lat: 33.9535,
    lng: -118.3392,
    priceMin: 120,
    priceMax: 750,
    tickets: [
      { name: "Floor", price: 120 },
      { name: "Lower Bowl", price: 280 },
      { name: "VIP Experience", price: 750 }
    ],
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    description: "A career-spanning spectacle celebrating every era of Taylor Swift's music. A once-in-a-generation live experience.",
    popularity: 99,
    type: "concert",
    ticketUrl: "https://www.ticketmaster.com"
  },
  {
    id: "ev-004",
    title: "Coachella Valley Music Festival",
    artist: "Various Artists",
    genre: "Indie",
    date: "2027-04-10T12:00:00",
    venue: "Empire Polo Club",
    city: "Indio",
    country: "USA",
    lat: 33.6823,
    lng: -116.2380,
    priceMin: 499,
    priceMax: 1299,
    tickets: [
      { name: "General Admission", price: 499 },
      { name: "VIP", price: 999 },
      { name: "Artist Pass", price: 1299 }
    ],
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80",
    description: "The ultimate desert festival experience featuring the biggest names in indie, hip-hop, electronic and more across multiple stages.",
    popularity: 97,
    type: "festival",
    ticketUrl: "https://www.coachella.com"
  },
  {
    id: "ev-005",
    title: "Kendrick Lamar - Grand National Tour",
    artist: "Kendrick Lamar",
    genre: "Hip-Hop",
    date: "2026-12-20T20:00:00",
    venue: "United Center",
    city: "Chicago",
    country: "USA",
    lat: 41.8807,
    lng: -87.6742,
    priceMin: 95,
    priceMax: 420,
    tickets: [
      { name: "Upper Level", price: 95 },
      { name: "Floor", price: 195 },
      { name: "VIP", price: 420 }
    ],
    image: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?auto=format&fit=crop&w=800&q=80",
    description: "Pulitzer Prize-winning artist Kendrick Lamar brings his powerful live show and catalog of classics to arenas worldwide.",
    popularity: 96,
    type: "concert",
    ticketUrl: "https://www.ticketmaster.com"
  },
  {
    id: "ev-006",
    title: "Coldplay Music of the Spheres",
    artist: "Coldplay",
    genre: "Pop",
    date: "2027-01-18T19:00:00",
    venue: "Wembley Stadium",
    city: "London",
    country: "UK",
    lat: 51.5560,
    lng: -0.2796,
    priceMin: 70,
    priceMax: 280,
    tickets: [
      { name: "Standing", price: 70 },
      { name: "Seated", price: 140 },
      { name: "Hospitality", price: 280 }
    ],
    image: "https://images.unsplash.com/photo-1459749411175-04bf529877ce?auto=format&fit=crop&w=800&q=80",
    description: "An immersive, sustainable stadium spectacular filled with hits, LED wristbands and pure joy from one of the world's biggest bands.",
    popularity: 95,
    type: "concert",
    ticketUrl: "https://www.ticketmaster.com"
  },
  {
    id: "ev-007",
    title: "Ultra Music Festival",
    artist: "Various Artists",
    genre: "EDM",
    date: "2027-03-27T14:00:00",
    venue: "Bayfront Park",
    city: "Miami",
    country: "USA",
    lat: 25.7781,
    lng: -80.1870,
    priceMin: 399,
    priceMax: 899,
    tickets: [
      { name: "General Admission", price: 399 },
      { name: "VIP", price: 699 },
      { name: "Ultra VIP", price: 899 }
    ],
    image: "https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?auto=format&fit=crop&w=800&q=80",
    description: "Miami's premier electronic music festival returns with world-class DJs, massive productions and the energy of South Beach.",
    popularity: 94,
    type: "festival",
    ticketUrl: "https://ultramusicfestival.com"
  },
  {
    id: "ev-008",
    title: "Norah Jones Intimate Evening",
    artist: "Norah Jones",
    genre: "Jazz",
    date: "2026-12-08T20:00:00",
    venue: "Blue Note Jazz Club",
    city: "New York",
    country: "USA",
    lat: 40.7306,
    lng: -74.0005,
    priceMin: 75,
    priceMax: 180,
    tickets: [
      { name: "Standard", price: 75 },
      { name: "Premium Table", price: 180 }
    ],
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a789?auto=format&fit=crop&w=800&q=80",
    description: "An intimate night of jazz and soul with Grammy-winning artist Norah Jones in the legendary Blue Note setting.",
    popularity: 88,
    type: "concert",
    ticketUrl: "https://www.bluenotejazz.com"
  },
  {
    id: "ev-009",
    title: "A.R. Rahman Live in Concert",
    artist: "A.R. Rahman",
    genre: "Bollywood",
    date: "2027-02-14T19:00:00",
    venue: "NSCI Dome",
    city: "Mumbai",
    country: "India",
    lat: 19.0176,
    lng: 72.8562,
    priceMin: 40,
    priceMax: 250,
    tickets: [
      { name: "Silver", price: 40 },
      { name: "Gold", price: 90 },
      { name: "Platinum", price: 250 }
    ],
    image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=800&q=80",
    description: "The Mozart of Madras brings his timeless Bollywood and world music hits to a spectacular live performance.",
    popularity: 93,
    type: "concert",
    ticketUrl: "https://in.bookmyshow.com"
  },
  {
    id: "ev-010",
    title: "Glastonbury Festival 2027",
    artist: "Various Artists",
    genre: "Rock",
    date: "2027-06-24T10:00:00",
    venue: "Worthy Farm",
    city: "Pilton",
    country: "UK",
    lat: 51.1550,
    lng: -2.5850,
    priceMin: 355,
    priceMax: 355,
    tickets: [
      { name: "Full Weekend", price: 355 }
    ],
    image: "https://images.unsplash.com/photo-1459749411175-04bf529877ce?auto=format&fit=crop&w=800&q=80",
    description: "The legendary five-day festival on Worthy Farm featuring the biggest names across every genre imaginable.",
    popularity: 99,
    type: "festival",
    ticketUrl: "https://www.glastonburyfestivals.co.uk"
  },
  {
    id: "ev-011",
    title: "Billie Eilish Hit Me Hard and Soft",
    artist: "Billie Eilish",
    genre: "Pop",
    date: "2026-12-12T20:00:00",
    venue: "The O2",
    city: "London",
    country: "UK",
    lat: 51.5030,
    lng: 0.0032,
    priceMin: 65,
    priceMax: 220,
    tickets: [
      { name: "Standing", price: 65 },
      { name: "Seated", price: 110 },
      { name: "VIP", price: 220 }
    ],
    image: "https://images.unsplash.com/photo-1501386761570-a8c57d0e6d2d?auto=format&fit=crop&w=800&q=80",
    description: "Billie Eilish brings her atmospheric, genre-defying live show supporting the Hit Me Hard and Soft era.",
    popularity: 97,
    type: "concert",
    ticketUrl: "https://www.ticketmaster.com"
  },
  {
    id: "ev-012",
    title: "Jazz at Lincoln Center Orchestra",
    artist: "Wynton Marsalis",
    genre: "Jazz",
    date: "2026-12-03T19:30:00",
    venue: "Rose Theater",
    city: "New York",
    country: "USA",
    lat: 40.7685,
    lng: -73.9822,
    priceMin: 55,
    priceMax: 150,
    tickets: [
      { name: "Balcony", price: 55 },
      { name: "Orchestra", price: 95 },
      { name: "Premium", price: 150 }
    ],
    image: "https://images.unsplash.com/photo-1415201364774-f6f0bb35e85b?auto=format&fit=crop&w=800&q=80",
    description: "World-class big band jazz led by the legendary Wynton Marsalis at the spiritual home of American jazz.",
    popularity: 85,
    type: "concert",
    ticketUrl: "https://www.jazz.org"
  },
  {
    id: "ev-013",
    title: "The Weeknd After Hours Til Dawn",
    artist: "The Weeknd",
    genre: "Pop",
    date: "2027-01-25T20:30:00",
    venue: "Rogers Centre",
    city: "Toronto",
    country: "Canada",
    lat: 43.6414,
    lng: -79.3894,
    priceMin: 90,
    priceMax: 400,
    tickets: [
      { name: "Upper", price: 90 },
      { name: "Floor", price: 180 },
      { name: "VIP", price: 400 }
    ],
    image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=800&q=80",
    description: "A cinematic stadium tour blending After Hours and Dawn FM into one unforgettable night.",
    popularity: 96,
    type: "concert",
    ticketUrl: "https://www.ticketmaster.com"
  },
  {
    id: "ev-014",
    title: "Sunburn Festival",
    artist: "Various Artists",
    genre: "EDM",
    date: "2026-12-28T16:00:00",
    venue: "Vagator Beach",
    city: "Goa",
    country: "India",
    lat: 15.5977,
    lng: 73.7449,
    priceMin: 50,
    priceMax: 300,
    tickets: [
      { name: "General", price: 50 },
      { name: "VIP", price: 150 },
      { name: "VVIP", price: 300 }
    ],
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    description: "Asia's biggest electronic music festival returns to the beaches of Goa with international headliners and non-stop energy.",
    popularity: 91,
    type: "festival",
    ticketUrl: "https://sunburn.in"
  },
  {
    id: "ev-015",
    title: "Classical Night with Lang Lang",
    artist: "Lang Lang",
    genre: "Classical",
    date: "2027-03-05T19:30:00",
    venue: "Carnegie Hall",
    city: "New York",
    country: "USA",
    lat: 40.7651,
    lng: -73.9799,
    priceMin: 60,
    priceMax: 250,
    tickets: [
      { name: "Balcony", price: 60 },
      { name: "Dress Circle", price: 120 },
      { name: "Parquet", price: 250 }
    ],
    image: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80",
    description: "Virtuoso pianist Lang Lang performs a program of Chopin, Liszt and contemporary works at the iconic Carnegie Hall.",
    popularity: 87,
    type: "concert",
    ticketUrl: "https://www.carnegiehall.org"
  },
  {
    id: "ev-016",
    title: "Imagine Dragons Evolve Tour",
    artist: "Imagine Dragons",
    genre: "Rock",
    date: "2026-12-22T19:00:00",
    venue: "T-Mobile Arena",
    city: "Las Vegas",
    country: "USA",
    lat: 36.1026,
    lng: -115.1782,
    priceMin: 55,
    priceMax: 220,
    tickets: [
      { name: "Upper", price: 55 },
      { name: "Floor", price: 110 },
      { name: "VIP", price: 220 }
    ],
    image: "https://images.unsplash.com/photo-1501386761570-a8c57d0e6d2d?auto=format&fit=crop&w=800&q=80",
    description: "High-energy anthems and spectacular production from one of the biggest rock bands of the decade.",
    popularity: 90,
    type: "concert",
    ticketUrl: "https://www.ticketmaster.com"
  },
  {
    id: "ev-017",
    title: "Lollapalooza Chicago",
    artist: "Various Artists",
    genre: "Indie",
    date: "2027-08-01T11:00:00",
    venue: "Grant Park",
    city: "Chicago",
    country: "USA",
    lat: 41.8722,
    lng: -87.6188,
    priceMin: 350,
    priceMax: 950,
    tickets: [
      { name: "4-Day GA", price: 350 },
      { name: "VIP", price: 650 },
      { name: "Platinum", price: 950 }
    ],
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80",
    description: "Four days of multi-genre music in the heart of Chicago featuring the biggest names in alternative, hip-hop and electronic.",
    popularity: 95,
    type: "festival",
    ticketUrl: "https://www.lollapalooza.com"
  },
  {
    id: "ev-018",
    title: "Last Minute: Local Indie Showcase",
    artist: "Various Local Artists",
    genre: "Indie",
    date: new Date(Date.now() + 36 * 60 * 60 * 1000).toISOString(),
    venue: "The Echo",
    city: "Los Angeles",
    country: "USA",
    lat: 34.0777,
    lng: -118.2606,
    priceMin: 15,
    priceMax: 25,
    tickets: [
      { name: "General", price: 15 },
      { name: "Advance+", price: 25 }
    ],
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    description: "Catch rising local indie bands in an intimate venue tonight / tomorrow. Perfect last-minute plan.",
    popularity: 70,
    type: "concert",
    ticketUrl: "#"
  },
  {
    id: "ev-019",
    title: "Last Minute: Jazz Night Downtown",
    artist: "City Jazz Collective",
    genre: "Jazz",
    date: new Date(Date.now() + 20 * 60 * 60 * 1000).toISOString(),
    venue: "Village Vanguard",
    city: "New York",
    country: "USA",
    lat: 40.7330,
    lng: -74.0025,
    priceMin: 35,
    priceMax: 50,
    tickets: [
      { name: "General", price: 35 },
      { name: "Table", price: 50 }
    ],
    image: "https://images.unsplash.com/photo-1415201364774-f6f0bb35e85b?auto=format&fit=crop&w=800&q=80",
    description: "Intimate jazz session starting within the next day. Limited seats.",
    popularity: 75,
    type: "concert",
    ticketUrl: "#"
  },
  {
    id: "ev-020",
    title: "Burning Man Inspired Experience",
    artist: "Various Artists",
    genre: "EDM",
    date: "2027-08-27T18:00:00",
    venue: "Black Rock Desert",
    city: "Nevada",
    country: "USA",
    lat: 40.7869,
    lng: -119.2066,
    priceMin: 575,
    priceMax: 1400,
    tickets: [
      { name: "Ticket + Vehicle", price: 575 },
      { name: "Ticket Only", price: 475 }
    ],
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80",
    description: "An immersive art and music gathering in the desert. Not a traditional festival — a temporary city of creativity.",
    popularity: 92,
    type: "festival",
    ticketUrl: "https://burningman.org"
  }
];

const DEMO_ARTISTS = [
  { id: "ar-01", name: "Arctic Monkeys", genre: "Rock", image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=300&q=80", bio: "English rock band known for sharp lyrics and stadium anthems." },
  { id: "ar-02", name: "Taylor Swift", genre: "Pop", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=300&q=80", bio: "Global superstar and one of the most influential artists of her generation." },
  { id: "ar-03", name: "Kendrick Lamar", genre: "Hip-Hop", image: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?auto=format&fit=crop&w=300&q=80", bio: "Pulitzer Prize-winning rapper and cultural icon." },
  { id: "ar-04", name: "Coldplay", genre: "Pop", image: "https://images.unsplash.com/photo-1459749411175-04bf529877ce?auto=format&fit=crop&w=300&q=80", bio: "British band famous for emotive stadium rock and visual spectacles." },
  { id: "ar-05", name: "Billie Eilish", genre: "Pop", image: "https://images.unsplash.com/photo-1501386761570-a8c57d0e6d2d?auto=format&fit=crop&w=300&q=80", bio: "Genre-bending artist with a unique voice and aesthetic." },
  { id: "ar-06", name: "The Weeknd", genre: "Pop", image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=300&q=80", bio: "Canadian singer known for dark R&B and cinematic productions." },
  { id: "ar-07", name: "Norah Jones", genre: "Jazz", image: "https://images.unsplash.com/photo-1511192336575-5a79af67a789?auto=format&fit=crop&w=300&q=80", bio: "Grammy-winning singer-songwriter blending jazz, pop and country." },
  { id: "ar-08", name: "A.R. Rahman", genre: "Bollywood", image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=300&q=80", bio: "Oscar-winning composer and the voice of modern Indian cinema." },
  { id: "ar-09", name: "Lang Lang", genre: "Classical", image: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=300&q=80", bio: "World-renowned pianist bringing classical music to new audiences." },
  { id: "ar-10", name: "Imagine Dragons", genre: "Rock", image: "https://images.unsplash.com/photo-1501386761570-a8c57d0e6d2d?auto=format&fit=crop&w=300&q=80", bio: "American pop-rock band with massive global hits." }
];

// Simulated API layer — replace internals with real fetch when you have an API key
const EventAPI = {
  // Set your Ticketmaster (or other) API key here for production
  apiKey: null, // e.g. "YOUR_TICKETMASTER_API_KEY"

  async getAllEvents() {
    // If apiKey is set, you could call a real endpoint here.
    // For this portfolio demo we always return curated sample data.
    return [...DEMO_EVENTS];
  },

  async searchEvents({ query = "", genre = "", city = "", sort = "date" } = {}) {
    let results = await this.getAllEvents();

    if (query) {
      const q = query.toLowerCase();
      results = results.filter(e =>
        e.title.toLowerCase().includes(q) ||
        e.artist.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q) ||
        e.city.toLowerCase().includes(q)
      );
    }
    if (genre) results = results.filter(e => e.genre === genre);
    if (city) results = results.filter(e => e.city === city);

    if (sort === "date") results.sort((a, b) => new Date(a.date) - new Date(b.date));
    else if (sort === "popularity") results.sort((a, b) => b.popularity - a.popularity);
    else if (sort === "price-low") results.sort((a, b) => a.priceMin - b.priceMin);
    else if (sort === "price-high") results.sort((a, b) => b.priceMin - a.priceMin);

    return results;
  },

  async getEventById(id) {
    const events = await this.getAllEvents();
    return events.find(e => e.id === id) || null;
  },

  async getFeatured(limit = 6) {
    const events = await this.getAllEvents();
    return events.filter(e => e.type === "concert").sort((a, b) => b.popularity - a.popularity).slice(0, limit);
  },

  async getFestivals(limit = 6) {
    const events = await this.getAllEvents();
    return events.filter(e => e.type === "festival").sort((a, b) => b.popularity - a.popularity).slice(0, limit);
  },

  async getLastMinute() {
    const now = Date.now();
    const in48h = now + 48 * 60 * 60 * 1000;
    const events = await this.getAllEvents();
    return events.filter(e => {
      const t = new Date(e.date).getTime();
      return t >= now && t <= in48h;
    });
  },

  async smartMatch({ genres = [], city = "", budget = 9999, when = "any" } = {}) {
    let results = await this.getAllEvents();
    if (genres.length) results = results.filter(e => genres.includes(e.genre));
    if (city) results = results.filter(e => e.city === city);
    results = results.filter(e => e.priceMin <= budget);

    const now = Date.now();
    if (when === "soon") {
      const limit = now + 30 * 24 * 60 * 60 * 1000;
      results = results.filter(e => new Date(e.date).getTime() <= limit);
    } else if (when === "month") {
      const d = new Date();
      results = results.filter(e => {
        const ed = new Date(e.date);
        return ed.getMonth() === d.getMonth() && ed.getFullYear() === d.getFullYear();
      });
    } else if (when === "quarter") {
      const limit = now + 90 * 24 * 60 * 60 * 1000;
      results = results.filter(e => new Date(e.date).getTime() <= limit);
    }

    return results.sort((a, b) => b.popularity - a.popularity);
  },

  getCities() {
    const cities = [...new Set(DEMO_EVENTS.map(e => e.city))].sort();
    return cities;
  },

  getArtists() {
    return DEMO_ARTISTS;
  }
};
