// ===== pages/booked-rooms.js =====

function renderBookedRooms() {
  const bookings = BookingService.getAll();

  return `
    <div class="booked-page">
      <div class="booked-header">
        <div style="max-width:1280px;margin:0 auto;">
          <div class="section-label" style="color:var(--gold-light);">My Bookings</div>
          <h1>Booked <em style="font-family:'Cormorant Garamond',serif;font-style:italic;color:var(--gold);">Rooms</em></h1>
          <p>${bookings.length === 0 ? 'No active bookings' : `${bookings.length} active booking${bookings.length > 1 ? 's' : ''}`}</p>
        </div>
      </div>

      <div class="booked-content">
        ${bookings.length === 0 ? renderEmptyState() : renderBookingsList(bookings)}
      </div>
    </div>
  `;
}

function renderEmptyState() {
  return `
    <div class="empty-state">
      <div class="empty-icon">🏨</div>
      <h3>No Bookings Yet</h3>
      <p>You haven't booked any rooms yet.<br/>Explore our curated Georgian hotels to begin your journey.</p>
      <button class="btn-explore" onclick="navigate('hotels')">Explore Hotels →</button>
    </div>
  `;
}

function renderBookingsList(bookings) {
  return `
    <!-- SUMMARY STRIP -->
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:1rem;margin-bottom:2.5rem;">
      <div style="background:var(--white);border-radius:12px;padding:1.25rem 1.5rem;border:1px solid rgba(201,168,76,0.12);text-align:center;">
        <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;font-weight:600;color:var(--gold-dark);">${bookings.length}</div>
        <div style="font-size:0.8rem;color:var(--text3);margin-top:4px;">Total Bookings</div>
      </div>
      <div style="background:var(--white);border-radius:12px;padding:1.25rem 1.5rem;border:1px solid rgba(201,168,76,0.12);text-align:center;">
        <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;font-weight:600;color:var(--gold-dark);">${bookings.reduce((s,b) => s + b.rooms.length, 0)}</div>
        <div style="font-size:0.8rem;color:var(--text3);margin-top:4px;">Total Rooms</div>
      </div>
      <div style="background:var(--white);border-radius:12px;padding:1.25rem 1.5rem;border:1px solid rgba(201,168,76,0.12);text-align:center;">
        <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;font-weight:600;color:var(--gold-dark);">$${bookings.reduce((s,b) => s + b.total, 0).toLocaleString()}</div>
        <div style="font-size:0.8rem;color:var(--text3);margin-top:4px;">Total Spent</div>
      </div>
      <div style="background:var(--white);border-radius:12px;padding:1.25rem 1.5rem;border:1px solid rgba(201,168,76,0.12);text-align:center;">
        <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;font-weight:600;color:var(--gold-dark);">${bookings.reduce((s,b) => s + b.days, 0)}</div>
        <div style="font-size:0.8rem;color:var(--text3);margin-top:4px;">Total Nights</div>
      </div>
    </div>

    <!-- BOOKINGS LIST -->
    ${bookings.map(b => renderBookingEntry(b)).join('')}

    <!-- EXPLORE MORE -->
    <div style="text-align:center;margin-top:2.5rem;padding-top:2rem;border-top:1px solid var(--cream2);">
      <p style="font-size:0.88rem;color:var(--text3);margin-bottom:1rem;">Want to explore more?</p>
      <button class="btn-explore" onclick="navigate('hotels')">Browse All Hotels →</button>
    </div>
  `;
}

function renderBookingEntry(booking) {
  return `
    <div class="booking-entry" id="booking-${booking.id}">
      <div class="booking-entry-header">
        <div>
          <div class="booking-hotel-name">${booking.hotelName}</div>
          <div class="booking-hotel-city">📍 ${booking.hotelCity}, Georgia · Booked on ${booking.date} · ID: ${booking.id}</div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="booking-status-badge">✓ ${booking.status}</span>
        </div>
      </div>

      <div class="booking-entry-body">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;padding-bottom:12px;border-bottom:1px solid var(--cream2);">
          <div style="font-size:0.82rem;color:var(--text3);">
            🌙 ${booking.days} night${booking.days > 1 ? 's' : ''} &nbsp;|&nbsp;
            🛏️ ${booking.rooms.length} room${booking.rooms.length > 1 ? 's' : ''}
          </div>
          <div style="font-size:0.78rem;color:var(--text3);">Rate per night shown below</div>
        </div>

        ${booking.rooms.map(room => `
          <div class="booked-room-row">
            <div>
              <div class="booked-room-name">${room.name}</div>
              <div class="booked-room-detail">${room.size_cat} · ${room.size} · ${room.features.slice(0,2).join(', ')}</div>
            </div>
            <div style="text-align:right;">
              <div class="booked-room-price">$${room.price}/night</div>
              <div style="font-size:0.75rem;color:var(--text3);">× ${booking.days} nights = $${room.price * booking.days}</div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="booking-entry-footer">
        <div>
          <div class="booking-total-label">Total Amount (incl. 12% tax)</div>
          <div class="booking-total-amount">
            <span class="currency">$${booking.total.toLocaleString()}</span>
          </div>
        </div>
        <div style="display:flex;gap:10px;align-items:center;">
          <button
            style="background:none;border:1px solid rgba(201,168,76,0.4);color:var(--gold-dark);padding:8px 18px;border-radius:6px;font-size:0.82rem;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all 0.2s;"
            onclick="navigate('hotel-details', ${booking.hotelId})"
          >View Hotel</button>
          <button class="btn-cancel-booking" onclick="cancelBooking('${booking.id}')">Cancel Booking</button>
        </div>
      </div>
    </div>
  `;
}

function cancelBooking(bookingId) {
  if (!confirm('Are you sure you want to cancel this booking?')) return;
  BookingService.remove(bookingId);
  showToast('Booking cancelled successfully.');
  // Re-render page
  document.getElementById('page-container').innerHTML = renderBookedRooms();
}
