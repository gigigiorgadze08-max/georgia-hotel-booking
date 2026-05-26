// ===== js/booking.js =====
// Booking state management

const BookingService = {
  // Get all bookings
  getAll() {
    try {
      return JSON.parse(localStorage.getItem('supra_bookings') || '[]');
    } catch { return []; }
  },

  // Save booking
  save(booking) {
    const bookings = this.getAll();
    bookings.push(booking);
    localStorage.setItem('supra_bookings', JSON.stringify(bookings));
    updateBookingBadge();
  },

  // Remove booking by id
  remove(bookingId) {
    const bookings = this.getAll().filter(b => b.id !== bookingId);
    localStorage.setItem('supra_bookings', JSON.stringify(bookings));
    updateBookingBadge();
  },

  // Count total booked items
  count() {
    return this.getAll().length;
  }
};

function updateBookingBadge() {
  const badge = document.getElementById('booking-badge');
  if (!badge) return;
  const count = BookingService.count();
  if (count > 0) {
    badge.textContent = count;
    badge.style.display = 'inline-flex';
  } else {
    badge.style.display = 'none';
  }
}

function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}
