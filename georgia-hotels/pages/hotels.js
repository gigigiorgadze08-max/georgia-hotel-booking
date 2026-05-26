// ===== pages/hotels.js =====

let hotelsFiltered = [...HOTELS];
let maxPrice = 1000;
let minRating = 0;
let selectedCategories = [];

function renderHotels() {
  return `
    <div class="hotels-page">
      <div class="hotels-page-header">
        <div style="max-width:1280px;margin:0 auto;">
          <div class="section-label" style="color:var(--gold-light);">All Hotels</div>
          <h1>Discover <em style="font-family:'Cormorant Garamond',serif;font-style:italic;color:var(--gold);">Georgia</em></h1>
          <p>Handpicked stays across 6 stunning destinations</p>
        </div>
      </div>

      <div class="hotels-layout">
        <!-- SIDEBAR -->
        <aside class="sidebar">
          <div class="sidebar-card">
            <h4>🔍 Search</h4>
            <input
              type="text"
              id="hotel-search-input"
              placeholder="Hotel name or city..."
              style="width:100%;padding:10px 14px;border:1.5px solid var(--cream2);border-radius:8px;font-family:'DM Sans',sans-serif;font-size:0.88rem;outline:none;background:var(--cream);"
              oninput="applyFilters()"
            />
          </div>

          <div class="sidebar-card">
            <h4>🏷️ Category</h4>
            <div class="filter-options">
              ${['Boutique','Luxury','Design','Mountain','Beach','Wine Country','City','Heritage'].map(cat => `
                <label class="filter-option">
                  <input type="checkbox" value="${cat}" onchange="toggleCategory('${cat}')" />
                  ${cat}
                </label>
              `).join('')}
            </div>
          </div>

          <div class="sidebar-card">
            <h4>💰 Max Price per Night</h4>
            <div class="price-range-wrap">
              <input type="range" min="50" max="1000" value="1000" step="10"
                oninput="maxPrice=parseInt(this.value); document.getElementById('price-val').textContent='$'+this.value; applyFilters()" />
              <div class="price-labels">
                <span>$50</span>
                <span id="price-val">$1000</span>
              </div>
            </div>
          </div>

          <div class="sidebar-card">
            <h4>⭐ Minimum Rating</h4>
            <div class="rating-filter">
              ${[0, 8, 8.5, 9, 9.2].map((r, i) => `
                <button class="rating-btn ${i===0?'active':''}" onclick="setRating(${r}, this)">${r===0?'Any':'${r}+'}</button>
              `).join('').replace(/\$\{r\}/g, '')}
              <button class="rating-btn active" onclick="setRating(0, this)">Any</button>
              <button class="rating-btn" onclick="setRating(8, this)">8.0+</button>
              <button class="rating-btn" onclick="setRating(8.5, this)">8.5+</button>
              <button class="rating-btn" onclick="setRating(9, this)">9.0+</button>
            </div>
          </div>

          <div class="sidebar-card">
            <h4>📍 Destination</h4>
            <div class="filter-options">
              ${['Tbilisi','Batumi','Kazbegi','Kakheti','Kutaisi','Anaklia'].map(city => `
                <label class="filter-option">
                  <input type="checkbox" value="${city}" class="city-filter" onchange="applyFilters()" />
                  ${city}
                </label>
              `).join('')}
            </div>
          </div>

          <div class="sidebar-card" style="background:var(--dark);border-color:transparent;">
            <h4 style="color:var(--gold);border-bottom-color:rgba(201,168,76,0.2);">🎯 Amenities</h4>
            <div class="filter-options">
              ${['Pool','Spa','Restaurant','Beach','Mountain View','Wine Tasting'].map(a => `
                <label class="filter-option" style="color:rgba(255,255,255,0.7);">
                  <input type="checkbox" value="${a}" />
                  ${a}
                </label>
              `).join('')}
            </div>
          </div>

          <button class="btn-apply-filters" onclick="resetFilters()">Reset Filters</button>
        </aside>

        <!-- MAIN CONTENT -->
        <main>
          <div class="sort-bar">
            <p id="hotels-count">${HOTELS.length} hotels found</p>
            <select class="sort-select" onchange="sortHotels(this.value)">
              <option value="default">Sort: Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="reviews">Most Reviewed</option>
            </select>
          </div>

          <div class="hotels-grid" id="hotels-results">
            ${HOTELS.map(h => renderHotelCardFull(h)).join('')}
          </div>

          <div id="no-results" style="display:none;text-align:center;padding:4rem 2rem;">
            <div style="font-size:3rem;margin-bottom:1rem;">🏨</div>
            <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.6rem;color:var(--text2);margin-bottom:0.5rem;">No hotels found</h3>
            <p style="color:var(--text3);">Try adjusting your filters</p>
          </div>
        </main>
      </div>
    </div>
  `;
}

function renderHotelCardFull(h) {
  const stars = '★'.repeat(h.stars) + '☆'.repeat(5 - h.stars);
  return `
    <div class="hotel-card" onclick="navigate('hotel-details', ${h.id})">
      <div class="hotel-card-img">
        <img src="${h.image}" alt="${h.name}" loading="lazy" />
        <span class="card-badge">${h.category}</span>
        <button class="card-fav" onclick="event.stopPropagation(); toggleFav(this)" title="Wishlist">♡</button>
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

function initHotels() {
  hotelsFiltered = [...HOTELS];
  selectedCategories = [];
  maxPrice = 1000;
  minRating = 0;
}

function toggleCategory(cat) {
  if (selectedCategories.includes(cat)) {
    selectedCategories = selectedCategories.filter(c => c !== cat);
  } else {
    selectedCategories.push(cat);
  }
  applyFilters();
}

function setRating(r, btn) {
  minRating = r;
  document.querySelectorAll('.rating-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  applyFilters();
}

function applyFilters() {
  const searchVal = (document.getElementById('hotel-search-input')?.value || '').toLowerCase();
  const cityChecks = Array.from(document.querySelectorAll('.city-filter:checked')).map(c => c.value);

  hotelsFiltered = HOTELS.filter(h => {
    if (searchVal && !h.name.toLowerCase().includes(searchVal) && !h.city.toLowerCase().includes(searchVal)) return false;
    if (selectedCategories.length && !selectedCategories.includes(h.category)) return false;
    if (h.price_from > maxPrice) return false;
    if (h.rating < minRating) return false;
    if (cityChecks.length && !cityChecks.includes(h.city)) return false;
    return true;
  });

  const grid = document.getElementById('hotels-results');
  const noRes = document.getElementById('no-results');
  const count = document.getElementById('hotels-count');

  if (!grid) return;

  if (hotelsFiltered.length === 0) {
    grid.innerHTML = '';
    if (noRes) noRes.style.display = 'block';
    if (count) count.textContent = '0 hotels found';
  } else {
    grid.innerHTML = hotelsFiltered.map(h => renderHotelCardFull(h)).join('');
    if (noRes) noRes.style.display = 'none';
    if (count) count.textContent = `${hotelsFiltered.length} hotel${hotelsFiltered.length > 1 ? 's' : ''} found`;
  }
}

function sortHotels(val) {
  let sorted = [...hotelsFiltered];
  switch(val) {
    case 'price-asc': sorted.sort((a,b) => a.price_from - b.price_from); break;
    case 'price-desc': sorted.sort((a,b) => b.price_from - a.price_from); break;
    case 'rating': sorted.sort((a,b) => b.rating - a.rating); break;
    case 'reviews': sorted.sort((a,b) => b.reviews - a.reviews); break;
    default: sorted = [...hotelsFiltered];
  }
  const grid = document.getElementById('hotels-results');
  if (grid) grid.innerHTML = sorted.map(h => renderHotelCardFull(h)).join('');
}

function resetFilters() {
  selectedCategories = [];
  maxPrice = 1000;
  minRating = 0;
  document.querySelectorAll('.filter-option input[type="checkbox"]').forEach(c => c.checked = false);
  document.querySelectorAll('.rating-btn').forEach(b => b.classList.remove('active'));
  const firstRatingBtn = document.querySelector('.rating-btn');
  if (firstRatingBtn) firstRatingBtn.classList.add('active');
  const searchInput = document.getElementById('hotel-search-input');
  if (searchInput) searchInput.value = '';
  applyFilters();
}
