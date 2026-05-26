// ===== pages/home.js =====

function renderHome() {
  const featuredHotels = HOTELS.slice(0, 3);
  const favHotels = HOTELS.slice(0, 4);
  const weekHotel = WEEK_HOTEL;

  return `
    <!-- HERO -->
    <section class="hero">
      <div class="hero-bg"></div>
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <div class="hero-tag">✦ Georgia's Premier Hotel Platform</div>
        <h1>Where Ancient<br /><em>Soul</em> Meets<br />Modern Luxury</h1>
        <p class="hero-desc">Discover Georgia's most celebrated hotels — from Tbilisi's design icons to Kazbegi's mountain retreats and Kakheti's legendary wine estates.</p>

        <div class="search-bar">
          <div class="search-field-wrap">
            <label>Destination</label>
            <input type="text" id="search-dest" placeholder="Tbilisi, Batumi, Kazbegi..." />
          </div>
          <div class="search-divider"></div>
          <div class="search-field-wrap">
            <label>Check In</label>
            <input type="date" id="search-in" />
          </div>
          <div class="search-divider"></div>
          <div class="search-field-wrap">
            <label>Check Out</label>
            <input type="date" id="search-out" />
          </div>
          <button class="btn-search" onclick="handleSearch()">Search</button>
        </div>

        <div class="hero-stats">
          <div class="hero-stat">
            <div class="num">9+</div>
            <div class="lbl">Curated Hotels</div>
          </div>
          <div class="hero-stat">
            <div class="num">5★</div>
            <div class="lbl">Avg. Rating</div>
          </div>
          <div class="hero-stat">
            <div class="num">6</div>
            <div class="lbl">Destinations</div>
          </div>
        </div>
      </div>
    </section>

    <!-- DESTINATIONS BAR -->
    <div class="dest-bar">
      <div class="dest-bar-inner">
        <span class="dest-label">Explore</span>
        ${['🏙️ Tbilisi', '🌊 Batumi', '🏔️ Kazbegi', '🍷 Kakheti', '🏛️ Kutaisi', '🌿 Anaklia'].map(d =>
          `<span class="dest-chip" onclick="navigate('hotels')">${d}</span>`
        ).join('')}
      </div>
    </div>

    <!-- FEATURED HOTELS (3 on home) -->
    <section class="section" style="background: var(--white);">
      <div class="section-inner">
        <div class="section-header">
          <div>
            <div class="section-label">Handpicked for You</div>
            <h2 class="section-title">Featured <em>Hotels</em></h2>
          </div>
          <a class="btn-see-all" onclick="navigate('hotels')">View All Hotels →</a>
        </div>
        <div class="hotels-grid">
          ${featuredHotels.map(h => renderHotelCard(h)).join('')}
        </div>
      </div>
    </section>

    <!-- HOTEL OF THE WEEK -->
    <section class="week-section">
      <div class="section-inner">
        <div class="section-label">Editor's Pick</div>
        <div style="margin-bottom: 2.5rem;">
          <h2 class="section-title">Hotel of the <em>Week</em></h2>
        </div>
        <div class="week-grid">
          <img class="week-main-img" src="${weekHotel.image}" alt="${weekHotel.name}" loading="lazy" />
          <div class="week-details">
            <div class="week-badge">⭐ Hotel of the Week</div>
            <h3 class="week-name">${weekHotel.name.split(' ').slice(0,2).join(' ')}<br /><em>${weekHotel.name.split(' ').slice(2).join(' ')}</em></h3>
            <p class="week-desc">${weekHotel.description}</p>
            <div class="week-facts">
              <div class="week-fact">
                <div class="week-fact-label">Location</div>
                <div class="week-fact-val">📍 ${weekHotel.city}</div>
              </div>
              <div class="week-fact">
                <div class="week-fact-label">Rating</div>
                <div class="week-fact-val">★ ${weekHotel.rating}/10</div>
              </div>
              <div class="week-fact">
                <div class="week-fact-label">Category</div>
                <div class="week-fact-val">${weekHotel.category}</div>
              </div>
              <div class="week-fact">
                <div class="week-fact-label">Reviews</div>
                <div class="week-fact-val">${weekHotel.reviews.toLocaleString()}+</div>
              </div>
            </div>
            <div class="week-price-row">
              <div>
                <div style="font-size:0.78rem;color:var(--text3);margin-bottom:4px;">From</div>
                <div class="week-price">$${weekHotel.price_from} <small>/ night</small></div>
              </div>
              <button class="btn-book-week" onclick="navigate('hotel-details', ${weekHotel.id})">Book Now →</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAVORITES -->
    <section class="fav-section">
      <div class="section-inner">
        <div class="section-header">
          <div>
            <div class="section-label" style="color:var(--gold-light);">Most Loved</div>
            <h2 class="section-title">Favourite <em>Rooms</em></h2>
          </div>
          <a class="btn-see-all" style="color:rgba(255,255,255,0.5);border-color:rgba(255,255,255,0.3)" onclick="navigate('hotels')">View All →</a>
        </div>
        <div class="fav-grid">
          ${favHotels.map(h => renderFavCard(h)).join('')}
        </div>
      </div>
    </section>

    <!-- WHY US SECTION -->
    <section class="section" style="background:var(--cream2);">
      <div class="section-inner">
        <div style="text-align:center;max-width:600px;margin:0 auto 3rem;">
          <div class="section-label" style="display:block;text-align:center;">Why Supra</div>
          <h2 class="section-title" style="text-align:center;">The Georgian <em>Difference</em></h2>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1.5rem;">
          ${[
            {icon:'🍷', title:'Wine Heritage', desc:'Every property connects you to 8,000 years of Georgian wine culture through curated tastings and cellar access.'},
            {icon:'🏔️', title:'Epic Landscapes', desc:'From Black Sea beaches to Caucasus peaks — your room view will be as memorable as the hotel itself.'},
            {icon:'🤝', title:'Georgian Hospitality', desc:'Georgian \"Tamada\" culture means you are always an honoured guest, never just a customer.'},
            {icon:'💰', title:'Best Price Guarantee', desc:'We work directly with hotels to ensure you always get the best available rate, with no hidden fees.'}
          ].map(f => `
            <div style="background:var(--white);border-radius:12px;padding:1.75rem;border:1px solid rgba(201,168,76,0.12);text-align:center;">
              <div style="font-size:2.5rem;margin-bottom:1rem;">${f.icon}</div>
              <h4 style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;font-weight:600;color:var(--text);margin-bottom:0.5rem;">${f.title}</h4>
              <p style="font-size:0.85rem;color:var(--text3);line-height:1.65;">${f.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderHotelCard(h) {
  const stars = '★'.repeat(h.stars) + '☆'.repeat(5 - h.stars);
  return `
    <div class="hotel-card" onclick="navigate('hotel-details', ${h.id})">
      <div class="hotel-card-img">
        <img src="${h.image}" alt="${h.name}" loading="lazy" />
        <span class="card-badge">${h.category}</span>
        <button class="card-fav" onclick="event.stopPropagation(); toggleFav(this)" title="Add to wishlist">♡</button>
      </div>
      <div class="hotel-card-body">
        <div class="card-city">📍 ${h.city}, Georgia</div>
        <div class="card-name">${h.name}</div>
        <div class="card-rating">
          <span class="stars">${stars}</span>
          <span class="rating-num">${h.rating}</span>
          <span class="rating-count">(${h.reviews.toLocaleString()} reviews)</span>
        </div>
        <div class="card-amenities">
          ${h.amenities.slice(0,3).map(a => `<span class="amenity-tag">${a}</span>`).join('')}
        </div>
        <div class="card-footer">
          <div class="card-price-wrap">
            <div class="from">From</div>
            <div class="card-price">$${h.price_from}<span> /night</span></div>
          </div>
          <button class="btn-card">View Hotel</button>
        </div>
      </div>
    </div>
  `;
}

function renderFavCard(h) {
  return `
    <div class="fav-card" onclick="navigate('hotel-details', ${h.id})">
      <img src="${h.image}" alt="${h.name}" loading="lazy" />
      <div class="fav-card-overlay">
        <div class="fav-tag">★ ${h.rating}</div>
        <div class="fav-city">📍 ${h.city}</div>
        <div class="fav-name">${h.name}</div>
        <div class="fav-rating">
          <span style="color:var(--gold);font-size:0.8rem;">${'★'.repeat(h.stars)}</span>
          <span style="font-size:0.78rem;color:rgba(255,255,255,0.5);">(${h.reviews} reviews)</span>
        </div>
        <div class="fav-price">$${h.price_from}<span> /night</span></div>
      </div>
    </div>
  `;
}

function initHome() {
  // Set default dates
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextWeek = new Date(today);
  nextWeek.setDate(nextWeek.getDate() + 7);

  const inEl = document.getElementById('search-in');
  const outEl = document.getElementById('search-out');
  if (inEl) inEl.value = tomorrow.toISOString().split('T')[0];
  if (outEl) outEl.value = nextWeek.toISOString().split('T')[0];
}

function handleSearch() {
  navigate('hotels');
}

function toggleFav(btn) {
  if (btn.textContent === '♡') {
    btn.textContent = '♥';
    btn.style.color = '#e74c3c';
    showToast('Added to your wishlist ♥');
  } else {
    btn.textContent = '♡';
    btn.style.color = '';
  }
}
