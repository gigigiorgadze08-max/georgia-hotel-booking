// ===== pages/hotel-details.js =====

let selectedRooms = [];  // Up to 4 rooms
let bookingDays = 1;
let currentHotelId = null;

function renderHotelDetails(hotelId) {
  const hotel = HOTELS.find(h => h.id === parseInt(hotelId));
  if (!hotel) return '<div style="padding:4rem;text-align:center;">Hotel not found.</div>';

  currentHotelId = hotel.id;
  selectedRooms = [];
  bookingDays = 1;

  const stars = '★'.repeat(hotel.stars) + '☆'.repeat(5 - hotel.stars);

  return `
    <div class="details-page">
      <!-- GALLERY -->
      <div class="details-gallery">
        <div class="gallery-main">
          <img class="gallery-img" src="${hotel.images[0]}" alt="${hotel.name}" />
        </div>
        <div><img class="gallery-img" src="${hotel.images[1]}" alt="" /></div>
        <div><img class="gallery-img" src="${hotel.images[2]}" alt="" /></div>
        <div><img class="gallery-img" src="${hotel.images[3]}" alt="" /></div>
      </div>

      <!-- CONTENT -->
      <div class="details-content">
        <div class="details-left">
          <div class="details-breadcrumb">
            <a onclick="navigate('home')">Home</a> ›
            <a onclick="navigate('hotels')">Hotels</a> ›
            ${hotel.name}
          </div>

          <h1 class="details-name">${hotel.name}</h1>

          <div class="details-meta">
            <span class="details-city">📍 ${hotel.address}</span>
            <span class="details-rating">
              <span class="rating-pill">★ ${hotel.rating}</span>
              <span style="font-size:0.82rem;color:var(--text3);">${hotel.reviews.toLocaleString()} reviews</span>
            </span>
            <span style="font-size:0.85rem;color:var(--gold-dark);">${hotel.category}</span>
          </div>

          <!-- TABS -->
          <div class="details-tabs">
            <div class="tab active" onclick="switchTab('rooms', this)">🛏️ Rooms</div>
            <div class="tab" onclick="switchTab('amenities', this)">✨ Amenities</div>
            <div class="tab" onclick="switchTab('about', this)">📖 About</div>
          </div>

          <!-- ROOMS TAB -->
          <div id="tab-rooms" class="tab-panel">
            <p style="font-size:0.88rem;color:var(--text3);margin-bottom:1.5rem;">Select up to 4 rooms. Click a room to add or remove it from your selection.</p>
            <div class="rooms-grid">
              ${hotel.rooms.map(room => renderRoomCard(room)).join('')}
            </div>
          </div>

          <!-- AMENITIES TAB -->
          <div id="tab-amenities" class="tab-panel" style="display:none;">
            <div class="amenities-grid">
              ${hotel.amenities.map(a => `
                <div class="amenity-item">
                  <span class="amenity-icon">${getAmenityIcon(a)}</span>
                  <span>${a}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- ABOUT TAB -->
          <div id="tab-about" class="tab-panel" style="display:none;">
            <p style="line-height:1.8;color:var(--text2);font-size:0.95rem;margin-bottom:1.5rem;font-weight:300;">${hotel.description}</p>
            <div style="background:var(--cream2);border-radius:12px;padding:1.5rem;">
              <h4 style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;margin-bottom:1rem;">Location</h4>
              <p style="font-size:0.88rem;color:var(--text2);">📍 ${hotel.address}</p>
              <p style="font-size:0.85rem;color:var(--text3);margin-top:0.5rem;">Click for directions and map</p>
            </div>
          </div>
        </div>

        <!-- BOOKING SIDEBAR -->
        <aside class="booking-sidebar">
          <div class="booking-card">
            <h3>Your Selection</h3>

            <div id="selected-rooms-list" class="selected-rooms-list">
              <p style="font-size:0.85rem;color:var(--text3);text-align:center;padding:1rem 0;">
                No rooms selected yet.<br/>Choose a room from the list.
              </p>
            </div>

            <div id="booking-days-section" style="display:none;">
              <div class="days-input-wrap">
                <label>Number of Nights</label>
                <div class="days-input">
                  <button class="days-btn" onclick="changeDays(-1)">−</button>
                  <div class="days-num" id="days-display">1</div>
                  <button class="days-btn" onclick="changeDays(1)">+</button>
                </div>
              </div>

              <div class="booking-total">
                <div class="total-row">
                  <span id="rooms-summary-label">Rooms × 1 night</span>
                  <span id="rooms-subtotal">$0</span>
                </div>
                <div class="total-row">
                  <span>Taxes & Fees (12%)</span>
                  <span id="tax-amount">$0</span>
                </div>
                <div class="total-final">
                  <span>Total</span>
                  <span class="price" id="grand-total">$0</span>
                </div>
              </div>
            </div>

            <button class="btn-confirm-booking" id="book-btn" disabled onclick="confirmBooking(${hotel.id})">
              Select Rooms to Book
            </button>

            <p style="font-size:0.75rem;color:var(--text3);text-align:center;margin-top:0.75rem;">
              ✓ Free cancellation · ✓ No prepayment needed
            </p>
          </div>

          <!-- HOTEL QUICK INFO -->
          <div class="booking-card" style="margin-top:1.25rem;">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:1rem;padding-bottom:1rem;border-bottom:1px solid var(--cream2);">
              <div style="width:48px;height:48px;border-radius:8px;overflow:hidden;flex-shrink:0;">
                <img src="${hotel.image}" style="width:100%;height:100%;object-fit:cover;" />
              </div>
              <div>
                <div style="font-family:'Cormorant Garamond',serif;font-size:1rem;font-weight:600;">${hotel.name}</div>
                <div style="font-size:0.75rem;color:var(--text3);">📍 ${hotel.city}</div>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:0.82rem;color:var(--text3);margin-bottom:6px;">
              <span>Stars</span><span>${'★'.repeat(hotel.stars)}</span>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:0.82rem;color:var(--text3);margin-bottom:6px;">
              <span>Rating</span><span style="color:var(--gold-dark);font-weight:500;">${hotel.rating} / 10</span>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:0.82rem;color:var(--text3);">
              <span>Starting from</span><span style="font-family:'Cormorant Garamond',serif;font-size:1rem;color:var(--gold-dark);">$${hotel.price_from}/night</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `;
}

function renderRoomCard(room) {
  const sizeIcons = { Small: '🛏️', Medium: '🏠', Large: '🏡', Penthouse: '👑' };
  return `
    <div class="room-card" id="room-${room.id}" onclick="toggleRoom(${JSON.stringify(room).replace(/"/g,"'")})">
      <img class="room-thumb" src="${room.image}" alt="${room.name}" loading="lazy" />
      <div class="room-info">
        <div class="room-name">${room.name}</div>
        <div class="room-size-badge">${sizeIcons[room.size_cat] || '🛏️'} ${room.size} · ${room.size_cat}</div>
        <div class="room-features">
          ${room.features.slice(0,3).map(f => `<span class="room-feat">✓ ${f}</span>`).join('')}
        </div>
      </div>
      <div class="room-pricing">
        <div class="room-price">$${room.price}</div>
        <div class="room-price-night">per night</div>
        <button class="btn-select-room" id="btn-${room.id}">+ Select</button>
      </div>
    </div>
  `;
}

function toggleRoom(roomObj) {
  if (typeof roomObj === 'string') {
    roomObj = JSON.parse(roomObj.replace(/'/g, '"'));
  }

  const idx = selectedRooms.findIndex(r => r.id === roomObj.id);

  if (idx >= 0) {
    // Deselect
    selectedRooms.splice(idx, 1);
    document.getElementById(`room-${roomObj.id}`)?.classList.remove('selected');
    const btn = document.getElementById(`btn-${roomObj.id}`);
    if (btn) { btn.textContent = '+ Select'; btn.classList.remove('selected'); }
  } else {
    // Limit to 4 rooms
    if (selectedRooms.length >= 4) {
      showToast('You can select up to 4 rooms per booking.');
      return;
    }
    selectedRooms.push(roomObj);
    document.getElementById(`room-${roomObj.id}`)?.classList.add('selected');
    const btn = document.getElementById(`btn-${roomObj.id}`);
    if (btn) { btn.textContent = '✓ Selected'; btn.classList.add('selected'); }
  }

  updateBookingSidebar();
}

function updateBookingSidebar() {
  const listEl = document.getElementById('selected-rooms-list');
  const daysSection = document.getElementById('booking-days-section');
  const bookBtn = document.getElementById('book-btn');

  if (!listEl) return;

  if (selectedRooms.length === 0) {
    listEl.innerHTML = `<p style="font-size:0.85rem;color:var(--text3);text-align:center;padding:1rem 0;">No rooms selected yet.<br/>Choose a room from the list.</p>`;
    if (daysSection) daysSection.style.display = 'none';
    if (bookBtn) { bookBtn.disabled = true; bookBtn.textContent = 'Select Rooms to Book'; }
    return;
  }

  listEl.innerHTML = selectedRooms.map(r => `
    <div class="sel-room-item">
      <div>
        <div class="sel-room-name">${r.name}</div>
        <div style="font-size:0.72rem;color:var(--text3);">${r.size_cat}</div>
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <span class="sel-room-price">$${r.price}/night</span>
        <button class="sel-room-remove" onclick="toggleRoom(${JSON.stringify(r).replace(/"/g,"'")})" title="Remove">×</button>
      </div>
    </div>
  `).join('');

  if (daysSection) daysSection.style.display = 'block';
  if (bookBtn) {
    bookBtn.disabled = false;
    bookBtn.textContent = `Book ${selectedRooms.length} Room${selectedRooms.length > 1 ? 's' : ''} →`;
  }

  updatePricing();
}

function updatePricing() {
  const subtotal = selectedRooms.reduce((s, r) => s + r.price, 0) * bookingDays;
  const tax = Math.round(subtotal * 0.12);
  const total = subtotal + tax;

  const roomsLabel = document.getElementById('rooms-summary-label');
  const subtotalEl = document.getElementById('rooms-subtotal');
  const taxEl = document.getElementById('tax-amount');
  const totalEl = document.getElementById('grand-total');
  const daysEl = document.getElementById('days-display');

  if (roomsLabel) roomsLabel.textContent = `${selectedRooms.length} room${selectedRooms.length > 1 ? 's' : ''} × ${bookingDays} night${bookingDays > 1 ? 's' : ''}`;
  if (subtotalEl) subtotalEl.textContent = `$${subtotal}`;
  if (taxEl) taxEl.textContent = `$${tax}`;
  if (totalEl) totalEl.textContent = `$${total}`;
  if (daysEl) daysEl.textContent = bookingDays;
}

function changeDays(delta) {
  bookingDays = Math.max(1, Math.min(30, bookingDays + delta));
  updatePricing();
}

function confirmBooking(hotelId) {
  if (selectedRooms.length === 0) return;

  const hotel = HOTELS.find(h => h.id === parseInt(hotelId));
  if (!hotel) return;

  const subtotal = selectedRooms.reduce((s, r) => s + r.price, 0) * bookingDays;
  const tax = Math.round(subtotal * 0.12);
  const total = subtotal + tax;

  const booking = {
    id: 'BK-' + Date.now(),
    hotelId: hotel.id,
    hotelName: hotel.name,
    hotelCity: hotel.city,
    hotelImage: hotel.image,
    rooms: [...selectedRooms],
    days: bookingDays,
    subtotal,
    tax,
    total,
    date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
    status: 'Confirmed'
  };

  BookingService.save(booking);
  showToast(`🎉 Booking confirmed! ${selectedRooms.length} room${selectedRooms.length > 1 ? 's' : ''} at ${hotel.name}`);

  setTimeout(() => navigate('booked'), 1200);
}

function switchTab(tabName, clickedTab) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.style.display = 'none');
  clickedTab.classList.add('active');
  const panel = document.getElementById(`tab-${tabName}`);
  if (panel) panel.style.display = 'block';
}

function initHotelDetails(hotelId) {
  selectedRooms = [];
  bookingDays = 1;
  currentHotelId = parseInt(hotelId);
}

function getAmenityIcon(amenity) {
  const icons = {
    'Free WiFi': '📶', 'Pool': '🏊', 'Spa': '💆', 'Restaurant': '🍽️', 'Bar': '🍸',
    'Gym': '🏋️', 'Parking': '🅿️', 'Beach': '🏖️', 'Wine': '🍷', 'Fireplace': '🔥',
    'Sauna': '🧖', 'Concierge': '🛎️', 'Casino': '🎰', 'Kids Club': '👶',
    'Tennis': '🎾', 'Yoga': '🧘', 'Horse': '🐴', 'Helicopter': '🚁'
  };
  for (const key of Object.keys(icons)) {
    if (amenity.toLowerCase().includes(key.toLowerCase())) return icons[key];
  }
  return '✓';
}
