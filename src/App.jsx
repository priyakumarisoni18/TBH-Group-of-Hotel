import React, { useEffect, useMemo, useState } from "react";
import logoUrl from "../THB Logo.png";

const places = [
  {
    name: "Hotel Archie Regency",
    location: "Ranchi",
    category: "hotel",
    variant: "central",
    slug: "archie-regency",
  },
  {
    name: "Hotel Golden Leaf",
    location: "Ranchi",
    category: "hotel",
    variant: "skyline",
    slug: "golden-leaf",
  },
  {
    name: "The Hungry Bird",
    location: "Ranchi",
    category: "restaurant",
    slug: "the-hungry-bird",
    description: "Seasonal plates, local ingredients, and a table worth lingering at.",
    rating: "4.9",
    reviews: "186",
    variant: "dining",
    label: "GUEST FAVOURITE",
  },
  {
    name: "THB Skyline",
    location: "Bokaro",
    category: "hotel",
    description: "A calm, contemporary stay made for slowing down and settling in.",
    rating: "4.7",
    reviews: "212",
    variant: "skyline",
  },
  {
    name: "The Courtyard",
    location: "Dhanbad",
    category: "restaurant",
    description: "An intimate dining room for good food and even better company.",
    rating: "4.8",
    reviews: "148",
    variant: "courtyard",
  },
];

const heroSlides = [
  {
    eyebrow: "A BETTER KIND OF GETAWAY",
    title: <>Find your own<br />pace in Ranchi.</>,
    description: "Thoughtful stays, local flavours, and a little more room to breathe.",
  },
  {
    eyebrow: "MADE FOR THE MOMENT",
    title: <>Make time<br />for something new.</>,
    description: "Discover places and experiences that feel like they were made for you.",
  },
  {
    eyebrow: "WELCOME TO THB",
    title: <>A warm welcome<br />is always waiting.</>,
    description: "Come for a night. Stay for the feeling of being right where you belong.",
  },
];

const hotelPages = {
  "archie-regency": {
    name: "Hotel Archie Regency",
    location: "Ranchi, Jharkhand",
    variant: "central",
    overview: "A Ranchi hotel with 18 rooms, a restaurant, and a banquet venue.",
    highlights: [
      { icon: "bi-door-open", title: "18 Rooms", detail: "Guest accommodation" },
      { icon: "bi-cup-hot", title: "Restaurant", detail: "On-site dining" },
      { icon: "bi-buildings", title: "Banquet", detail: "Events and gatherings" },
    ],
  },
  "golden-leaf": {
    name: "Hotel Golden Leaf",
    location: "Ranchi, Jharkhand",
    variant: "skyline",
    overview: "Hotel details and amenities will be added soon.",
    highlights: [],
  },
};

function BrandMark() {
  return (
    <a className="brand-lockup" href="/#home" aria-label="THB Group of Hotels home">
      <img
        className="brand-logo"
        src={logoUrl}
        alt="THB Group of Hotels — The Benchmark of Refined Hospitality"
      />
    </a>
  );
}

function PropertyArtwork({ variant }) {
  return (
    <div className={`property-art ${variant}`} aria-hidden="true">
      <span className="art-sun" />
      <span className="art-horizon" />
      <span className="art-building">
        <i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
      </span>
      <span className="art-foreground" />
    </div>
  );
}

function HotelDetailsPage({ hotel }) {
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");

  useEffect(() => {
    document.title = `${hotel.name} | THB Group of Hotels`;
  }, [hotel.name]);

  const prepareRoomRequest = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const checkIn = String(formData.get("checkIn"));
    const checkOut = String(formData.get("checkOut"));
    const rooms = String(formData.get("rooms"));
    const guests = String(formData.get("guests"));
    const subject = encodeURIComponent(`Room request - ${hotel.name}`);
    const body = encodeURIComponent(
      `Hello, I would like to request a room at ${hotel.name} in ${hotel.location}.\n\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nRooms: ${rooms}\nGuests: ${guests}\n\nPlease confirm availability.`,
    );

    setBookingEmail(`mailto:info@thbgroupofhotel.com?subject=${subject}&body=${body}`);
    setBookingMessage("Open the email request to send your details. Your rooms are not confirmed until the hotel replies.");
  };

  return (
    <div className="hotel-details-page">
      <header className="site-header">
        <nav className="navbar page-shell" aria-label="Main navigation">
          <BrandMark />
          <a className="button button-dark" href="/#discover">
            <i className="bi bi-arrow-left" /> All hotels
          </a>
        </nav>
      </header>
      <main className="hotel-detail-main page-shell">
        <div className="hotel-detail-hero">
          <div className="hotel-detail-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> {hotel.location.toUpperCase()}</p>
            <h1>{hotel.name}</h1>
            <p>{hotel.overview}</p>
            <a className="button button-gold" href="#book-rooms">
              Book rooms <i className="bi bi-arrow-down" />
            </a>
          </div>
          <div className="hotel-detail-art">
            <PropertyArtwork variant={hotel.variant} />
          </div>
        </div>
        <section className="hotel-detail-information" aria-labelledby="hotel-information-heading">
          <p className="eyebrow"><span className="eyebrow-line" /> GET TO KNOW THE HOTEL</p>
          <h2 id="hotel-information-heading">Hotel information</h2>
          {hotel.highlights.length ? (
            <div className="row g-3 hotel-highlight-grid">
              {hotel.highlights.map((highlight) => (
                <div className="col-12 col-md-4" key={highlight.title}>
                  <article className="hotel-highlight">
                    <i className={`bi ${highlight.icon}`} aria-hidden="true" />
                    <h3>{highlight.title}</h3>
                    <p>{highlight.detail}</p>
                  </article>
                </div>
              ))}
            </div>
          ) : (
            <p className="hotel-details-pending">{hotel.overview}</p>
          )}
        </section>
        <section className="hotel-room-booking" id="book-rooms" aria-labelledby="room-booking-heading">
          <div className="room-booking-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> PLAN YOUR HOTEL BOOKING</p>
            <h2 id="room-booking-heading">Book rooms at {hotel.name}</h2>
            <p>Choose your dates and party size to prepare a room request.</p>
          </div>
          <form className="room-booking-form" onSubmit={prepareRoomRequest}>
            <label>
              <span>Check in</span>
              <input type="date" name="checkIn" required />
            </label>
            <label>
              <span>Check out</span>
              <input type="date" name="checkOut" required />
            </label>
            <label>
              <span>Rooms</span>
              <select name="rooms" defaultValue="1" required>
                <option value="1">1 room</option>
                <option value="2">2 rooms</option>
                <option value="3">3 rooms</option>
                <option value="4+">4+ rooms</option>
              </select>
            </label>
            <label>
              <span>Guests</span>
              <select name="guests" defaultValue="2" required>
                <option value="1">1 guest</option>
                <option value="2">2 guests</option>
                <option value="3">3 guests</option>
                <option value="4+">4+ guests</option>
              </select>
            </label>
            <button className="button button-gold" type="submit">
              Prepare room request <i className="bi bi-arrow-right" />
            </button>
            {bookingMessage && (
              <div className="room-booking-response" role="status">
                <p>{bookingMessage}</p>
                <a className="text-link" href={bookingEmail}>Open email request <i className="bi bi-envelope" /></a>
              </div>
            )}
          </form>
        </section>
      </main>
      <footer className="hotel-detail-footer">
        <div className="page-shell">
          <span>THB Group of Hotels</span>
          <a href="/#discover">Back to all hotels <i className="bi bi-arrow-right" /></a>
        </div>
      </footer>
    </div>
  );
}

function RestaurantDetailsPage() {
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");

  useEffect(() => {
    document.title = "The Hungry Bird | THB Group of Hotels";
  }, []);

  const prepareBookingRequest = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const date = String(formData.get("date"));
    const time = String(formData.get("time"));
    const individuals = String(formData.get("individuals"));
    const subject = encodeURIComponent("Table request - The Hungry Bird");
    const body = encodeURIComponent(
      `Hello, I would like to request a table at The Hungry Bird in Ranchi.\n\nDate: ${date}\nTime: ${time}\nNumber of individuals: ${individuals}\n\nPlease confirm availability.`,
    );

    setBookingEmail(`mailto:info@thbgroupofhotel.com?subject=${subject}&body=${body}`);
    setBookingMessage("Open the email request to send your details. Your table is not confirmed until the restaurant replies.");
  };

  return (
    <div className="restaurant-details-page">
      <header className="site-header">
        <nav className="navbar page-shell" aria-label="Main navigation">
          <BrandMark />
          <a className="button button-dark" href="/#booking">
            <i className="bi bi-arrow-left" /> Back to dining
          </a>
        </nav>
      </header>
      <main>
        <section className="restaurant-detail-hero page-shell">
          <div className="restaurant-detail-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> RESTAURANT · RANCHI</p>
            <h1>The Hungry Bird</h1>
            <p>Seasonal plates, local ingredients, and a table worth lingering at.</p>
            <a className="button button-gold" href="#book-table">
              Book a table <i className="bi bi-arrow-down" />
            </a>
          </div>
          <div className="restaurant-hero-art">
            <PropertyArtwork variant="dining" />
            <span className="restaurant-art-caption">THE HUNGRY BIRD · RANCHI</span>
          </div>
        </section>

        <section className="restaurant-gallery-section">
          <div className="page-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> A CLOSER LOOK</p>
                <h2>A place to gather around good food.</h2>
              </div>
              <span className="section-note">The Hungry Bird · Ranchi</span>
            </div>
            <div className="restaurant-gallery">
              {[
                ["Dining room", "gallery-room"],
                ["Food & drinks", "gallery-dining"],
                ["A table for two", "gallery-table"],
                ["Gather together", "gallery-gather"],
              ].map(([caption, style]) => (
                <figure className="restaurant-gallery-item" key={caption}>
                  <div className={`restaurant-gallery-art ${style}`} aria-hidden="true">
                    <span />
                    <i /><i /><i />
                  </div>
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
            </div>
            <p className="gallery-note">Gallery artwork is a visual placeholder; hotel photography can be added later.</p>
          </div>
        </section>

        <section className="restaurant-booking-section" id="book-table">
          <div className="page-shell restaurant-booking-layout">
            <div className="restaurant-booking-copy">
              <p className="eyebrow eyebrow-light">SAVE A SEAT</p>
              <h2>Let’s get a table ready.</h2>
              <p>Choose a date, time, and party size to prepare a table request for The Hungry Bird.</p>
            </div>
            <form className="restaurant-booking-form" onSubmit={prepareBookingRequest}>
              <label>
                <span>Date</span>
                <input type="date" name="date" required />
              </label>
              <label>
                <span>Time</span>
                <input type="time" name="time" required />
              </label>
              <label>
                <span>Number of individuals</span>
                <select name="individuals" defaultValue="2" required>
                  <option value="1">1 individual</option>
                  <option value="2">2 individuals</option>
                  <option value="3">3 individuals</option>
                  <option value="4">4 individuals</option>
                  <option value="5+">5+ individuals</option>
                </select>
              </label>
              <button className="button button-gold" type="submit">
                Prepare request <i className="bi bi-arrow-right" />
              </button>
              {bookingMessage && (
                <div className="booking-response" role="status">
                  <p>{bookingMessage}</p>
                  <a className="text-link text-link-light" href={bookingEmail}>Open email request <i className="bi bi-envelope" /></a>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>
      <footer className="hotel-detail-footer">
        <div className="page-shell">
          <span>THB Group of Hotels</span>
          <a href="/#discover">Back to hotels and dining <i className="bi bi-arrow-right" /></a>
        </div>
      </footer>
    </div>
  );
}

function App() {
  const [activeType, setActiveType] = useState("hotel");
  const [location, setLocation] = useState("Ranchi");
  const [slide, setSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchMessage, setSearchMessage] = useState("");

  const visiblePlaces = useMemo(
    () => places.filter((place) => place.category === activeType),
    [activeType],
  );

  const featuredPlaces = useMemo(
    () => visiblePlaces.filter((place) => location === "All Locations" || place.location === location),
    [location, visiblePlaces],
  );
  const hotelSlug = window.location.pathname.match(/^\/hotels\/([^/]+)\/?$/)?.[1];
  const restaurantSlug = window.location.pathname.match(/^\/restaurants\/([^/]+)\/?$/)?.[1];

  const changeSlide = (direction) => {
    setSlide((current) => (current + direction + heroSlides.length) % heroSlides.length);
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const matches = featuredPlaces.length;
    const typeLabel = activeType === "hotel"
      ? matches === 1 ? "hotel" : "hotels"
      : matches === 1 ? "restaurant" : "restaurants";
    setSearchMessage(
      matches
        ? `${matches} ${typeLabel} to explore in ${location}.`
        : `We’re adding more ${typeLabel} in ${location}. Try another location.`,
    );
    document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" });
  };

  const closeMenu = () => setMenuOpen(false);

  if (hotelSlug && hotelPages[hotelSlug]) {
    return <HotelDetailsPage hotel={hotelPages[hotelSlug]} />;
  }
  if (restaurantSlug === "the-hungry-bird") {
    return <RestaurantDetailsPage />;
  }

  return (
    <>
      <header className="site-header">
        <nav className="navbar page-shell" aria-label="Main navigation">
          <BrandMark />
          <button
            className="nav-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`} />
          </button>
          <div className={`nav-content ${menuOpen ? "is-open" : ""}`}>
            <div className="nav-links">
              <a className="nav-link active" href="#home" onClick={closeMenu}>Home</a>
              <a className="nav-link" href="#discover" onClick={closeMenu}>The Hotels</a>
              <a className="nav-link" href="#experiences" onClick={closeMenu}>Our Rooms</a>
              <a className="nav-link" href="#experiences" onClick={closeMenu}>Food &amp; Drinks</a>
              <a className="nav-link" href="#services" onClick={closeMenu}>Services</a>
            </div>
            <a className="button button-dark nav-book" href="#booking" onClick={closeMenu}>
              Book rooms <i className="bi bi-arrow-up-right" />
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="hero-grid page-shell">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-light">
                <span className="eyebrow-line" /> {heroSlides[slide].eyebrow}
              </p>
              <h1>{heroSlides[slide].title}</h1>
              <p className="hero-description">{heroSlides[slide].description}</p>
              <div className="hero-actions">
                <a className="button button-gold" href="#discover">
                  Explore hotels <i className="bi bi-arrow-right" />
                </a>
                <a className="text-link text-link-light" href="#story">
                  Our story <i className="bi bi-arrow-up-right" />
                </a>
              </div>
            </div>

            <div className="hero-art" aria-hidden="true">
              <div className="hero-moon" />
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
              <div className="hero-hills hill-back" />
              <div className="hero-hills hill-front" />
              <div className="hero-hotel">
                <div className="hotel-roof" />
                <div className="hotel-floors">
                  <span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
                </div>
                <div className="hotel-entry" />
              </div>
              <div className="hero-water" />
              <span className="art-caption">A QUIETER KIND OF LUXURY <i className="bi bi-arrow-down-right" /></span>
            </div>
          </div>
          <div className="hero-controls">
            <button type="button" aria-label="Previous featured message" onClick={() => changeSlide(-1)}>
              <i className="bi bi-arrow-left" />
            </button>
            <div className="hero-dots" aria-label={`Featured message ${slide + 1} of ${heroSlides.length}`}>
              {heroSlides.map((item, index) => (
                <button
                  type="button"
                  key={item.eyebrow}
                  className={index === slide ? "is-active" : ""}
                  aria-label={`Show featured message ${index + 1}`}
                  aria-current={index === slide ? "true" : undefined}
                  onClick={() => setSlide(index)}
                />
              ))}
            </div>
            <button type="button" aria-label="Next featured message" onClick={() => changeSlide(1)}>
              <i className="bi bi-arrow-right" />
            </button>
          </div>
        </section>

        <section className="booking-wrap page-shell" id="booking" aria-label="Find a hotel or restaurant">
          <form className="booking-panel" onSubmit={handleSearch}>
            <div className="booking-topline">
              <div>
                <p className="eyebrow">YOUR NEXT STOP</p>
                <h2>Where to?</h2>
              </div>
              <div className="booking-tabs" role="group" aria-label="Choose what to discover">
                <button
                  type="button"
                  className={activeType === "hotel" ? "selected" : ""}
                  aria-pressed={activeType === "hotel"}
                  onClick={() => { setActiveType("hotel"); setSearchMessage(""); }}
                >
                  <i className="bi bi-buildings" /> Hotels
                </button>
                <button
                  type="button"
                  className={activeType === "restaurant" ? "selected" : ""}
                  aria-pressed={activeType === "restaurant"}
                  onClick={() => { setActiveType("restaurant"); setSearchMessage(""); }}
                >
                  <i className="bi bi-cup-hot" /> Dining
                </button>
              </div>
            </div>
            <div className="booking-fields">
              <label className="booking-field destination-field">
                <span><i className="bi bi-geo-alt" /> Destination</span>
                <select value={location} onChange={(event) => { setLocation(event.target.value); setSearchMessage(""); }}>
                  <option>Ranchi</option>
                  <option>All Locations</option>
                </select>
              </label>
              <button
                className="search-button"
                type="submit"
                aria-label={activeType === "hotel" ? "Find Hotel" : "Find Restaurants"}
              >
                <i className="bi bi-search" />
                <span>{activeType === "hotel" ? "Find Hotel" : "Find Restaurants"}</span>
              </button>
            </div>
            {searchMessage && <p className="search-message" role="status">{searchMessage}</p>}
            <div className="popular-locations">
              <span>EXPLORE BY LOCATION</span>
              {["Ranchi", "All Locations"].map((city) => (
                <button type="button" key={city} onClick={() => { setLocation(city); setSearchMessage(""); }}>
                  {city}
                </button>
              ))}
            </div>
          </form>
        </section>

        <section className="discover-section page-shell" id="discover">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> {location.toUpperCase()} · JHARKHAND</p>
              <h2>{activeType === "hotel" ? "Hotels that feel like yours." : "Restaurants worth finding."}</h2>
            </div>
            <a className="text-link" href="#experiences">View all <i className="bi bi-arrow-right" /></a>
          </div>
          <div className="discover-intro">
            <p>Thoughtful places, handpicked for the way you like to travel.</p>
            {featuredPlaces.some((place) => place.rating) && (
              <div className="rating-legend"><span>★★★★★</span> Loved by our guests</div>
            )}
          </div>

          <div className="row g-4 property-grid">
            {featuredPlaces.length ? featuredPlaces.map((place, index) => (
              <div className={`col-12 ${featuredPlaces.length === 1 ? "col-md-8 col-lg-6" : featuredPlaces.length === 2 ? "col-md-6 col-lg-6" : "col-md-6 col-lg-4"}`} key={place.name}>
                <article className={`property-card ${index === 0 ? "property-card-featured" : ""}`}>
                  <div className="property-art-wrap">
                    <PropertyArtwork variant={place.variant} />
                    {place.label && <span className="property-label">{place.label}</span>}
                    <button className="save-button" type="button" aria-label={`Save ${place.name}`}>
                      <i className="bi bi-heart" />
                    </button>
                  </div>
                  <div className="property-info">
                    <div className="property-meta">
                      <span><i className="bi bi-geo-alt-fill" /> {place.location}, Jharkhand</span>
                      <span>{place.category === "hotel" ? "HOTEL" : "DINING"}</span>
                    </div>
                    <h3>{place.name}</h3>
                    {place.description && <p>{place.description}</p>}
                    <div className="property-bottom">
                      {place.rating && (
                        <div className="rating"><strong>{place.rating}</strong><span>★★★★★</span><small>({place.reviews})</small></div>
                      )}
                      <a
                        className="property-link"
                        href={place.slug
                          ? `/${place.category === "restaurant" ? "restaurants" : "hotels"}/${place.slug}`
                          : "#experiences"}
                      >
                        Discover <i className="bi bi-arrow-up-right" />
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            )) : (
              <div className="col-12">
                <div className="empty-state">
                  <i className="bi bi-compass" />
                  <h3>Something lovely is on its way.</h3>
                  <p>We don’t have a {activeType === "hotel" ? "hotel" : "restaurant"} listed in {location} just yet. Explore all locations instead.</p>
                  <button className="button button-dark" type="button" onClick={() => setLocation("All Locations")}>Explore All Locations</button>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="experiences-section" id="experiences">
          <div className="page-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> MORE TO MAKE OF YOUR VISIT</p>
                <h2>Little moments. Well considered.</h2>
              </div>
              <span className="section-note">The THB way of doing hospitality</span>
            </div>
            <div className="row g-3 experience-grid">
              <div className="col-12 col-md-4">
                <a className="experience-card experience-wellness" href="#services">
                  <span className="experience-icon"><i className="bi bi-stars" /></span>
                  <span className="experience-number">01 / RESET</span>
                  <strong>Make space<br />to unwind.</strong>
                  <span className="experience-arrow"><i className="bi bi-arrow-up-right" /></span>
                </a>
              </div>
              <div className="col-12 col-md-4">
                <a className="experience-card experience-dining" href="#services">
                  <span className="experience-icon"><i className="bi bi-cup-hot" /></span>
                  <span className="experience-number">02 / SAVOUR</span>
                  <strong>Good things<br />are on the table.</strong>
                  <span className="experience-arrow"><i className="bi bi-arrow-up-right" /></span>
                </a>
              </div>
              <div className="col-12 col-md-4">
                <a className="experience-card experience-gather" href="#services">
                  <span className="experience-icon"><i className="bi bi-people" /></span>
                  <span className="experience-number">03 / GATHER</span>
                  <strong>Bring everyone<br />a little closer.</strong>
                  <span className="experience-arrow"><i className="bi bi-arrow-up-right" /></span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="story-section page-shell" id="story">
          <div className="story-mark" aria-hidden="true">T</div>
          <div className="story-copy">
            <p className="eyebrow eyebrow-light">A NOTE FROM OUR FOUNDER</p>
            <h2>Hospitality should feel<br />like coming home.</h2>
            <p>We started THB with a simple thought: the best stays are the ones that make you feel seen. Every detail, every welcome, every shared meal is our way of making that feeling real.</p>
            <span className="founder-signature">Priya Soni <small>Founder, THB Group</small></span>
          </div>
          <div className="story-quote" aria-hidden="true">“</div>
        </section>

        <section className="services-strip page-shell" id="services" aria-label="Hotel services">
          <div><i className="bi bi-wifi" /><span>Always connected<small>Complimentary Wi-Fi</small></span></div>
          <div><i className="bi bi-cup-hot" /><span>Made with care<small>Dining for every mood</small></span></div>
          <div><i className="bi bi-door-open" /><span>Here for you<small>Thoughtful room service</small></span></div>
          <div><i className="bi bi-car-front" /><span>Arrive with ease<small>Convenient parking</small></span></div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell">
          <div className="footer-main">
            <div className="footer-brand">
              <BrandMark />
              <p>Good stays. Good food.<br />A little more heart in everything.</p>
            </div>
            <div className="footer-column">
              <h2>EXPLORE</h2>
              <a href="#discover">Our hotels</a>
              <a href="#experiences">Dining</a>
              <a href="#services">Experiences</a>
            </div>
            <div className="footer-column">
              <h2>GET IN TOUCH</h2>
              <a href="tel:+919876543210"><i className="bi bi-telephone" /> +91 98765 43210</a>
              <a href="mailto:info@thbgroupofhotel.com"><i className="bi bi-envelope" /> info@thbgroupofhotel.com</a>
              <span>Ranchi, Jharkhand, India</span>
            </div>
            <div className="footer-invite">
              <p className="eyebrow eyebrow-light">SOMETHING GOOD IS WAITING</p>
              <a className="button button-gold" href="#booking">Find a hotel <i className="bi bi-arrow-right" /></a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} THB Group of Hotels</span>
            <span>Made for good stays in Jharkhand.</span>
            <div><a href="#home">Privacy</a><a href="#home">Terms</a></div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
