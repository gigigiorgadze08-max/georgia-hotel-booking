// ===== js/app.js =====
// SPA Router and Registration

let currentUser = null;

// ===== REGISTRATION =====
function handleRegister() {
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const phone = document.getElementById('reg-phone').value.trim();
  const errEl = document.getElementById('reg-error');

  if (!name || name.length < 2) {
    errEl.textContent = 'Please enter your full name (at least 2 characters).';
    return;
  }
  if (!email || !email.includes('@') || !email.includes('.')) {
    errEl.textContent = 'Please enter a valid email address.';
    return;
  }
  if (!phone || phone.length < 6) {
    errEl.textContent = 'Please enter a valid phone number.';
    return;
  }

  errEl.textContent = '';
  currentUser = { name, email, phone };
  localStorage.setItem('supra_user', JSON.stringify(currentUser));

  // Update UI
  document.getElementById('user-greeting').textContent = `Hello, ${name.split(' ')[0]}`;
  document.getElementById('user-avatar').textContent = name.charAt(0).toUpperCase();

  // Hide modal, show app
  document.getElementById('reg-overlay').style.display = 'none';
  document.getElementById('app').style.display = 'block';

  updateBookingBadge();
  navigate('home');
}

// ===== ROUTER =====
function navigate(page, param) {
  const container = document.getElementById('page-container');
  container.style.opacity = '0';
  container.style.transition = 'opacity 0.2s';

  setTimeout(() => {
    switch(page) {
      case 'home':
        container.innerHTML = renderHome();
        initHome();
        break;
      case 'hotels':
        container.innerHTML = renderHotels();
        initHotels();
        break;
      case 'hotel-details':
        container.innerHTML = renderHotelDetails(param);
        initHotelDetails(param);
        break;
      case 'booked':
        container.innerHTML = renderBookedRooms();
        break;
      default:
        container.innerHTML = renderHome();
        initHome();
    }
    container.style.opacity = '1';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 180);
}

// ===== INIT =====
window.addEventListener('DOMContentLoaded', () => {
  // Check if user already registered
  const saved = localStorage.getItem('supra_user');
  if (saved) {
    try {
      currentUser = JSON.parse(saved);
      document.getElementById('reg-overlay').style.display = 'none';
      document.getElementById('app').style.display = 'block';
      document.getElementById('user-greeting').textContent = `Hello, ${currentUser.name.split(' ')[0]}`;
      document.getElementById('user-avatar').textContent = currentUser.name.charAt(0).toUpperCase();
      updateBookingBadge();
      navigate('home');
    } catch {
      // Show registration
    }
  }

  // Allow Enter key on form
  document.querySelectorAll('.field-group input').forEach(inp => {
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') handleRegister();
    });
  });
});
