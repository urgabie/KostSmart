
// DATA
const packages = [
    {
        id: 1,
        name: 'Paket Premium',
        price: 750000,
        badge: 'Populer',
        Image: 'https://scontent.fplm4-1.fna.fbcdn.net/v/t39.30808-6/543412397_780152874950704_3298294474523834586_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=e06c5d&_nc_eui2=AeFY2i9WQWczw0Yu322ne8ieHEP3ICQCgLkcQ_cgJAKAuRXQYnmkz0BqA_aHpE8WuPmL0B5CSQg-sYZoHfxsWkio&_nc_ohc=_DvvajLUV4oQ7kNvwGgtrXQ&_nc_oc=AdrFIQymu5pvn6h169cP1hXwtcazVt6zRfzSEz4fIaRQjc4fEFpDIs0TM198nwaVVteJ60GgqbYlpgvtzNRg8k5x&_nc_zt=23&_nc_ht=scontent.fplm4-1.fna&_nc_gid=oo8OpDltTJXs_FrTkuDlgg&_nc_ss=7b2a8&oh=00_Af5K0cJehzndV71CN5h12JUK0tH6FppEdmuP-3adAjEVjw&oe=6A05AE9C',
        features: ['Wi-Fi Gratis', 'Air Panas 24 Jam', 'Kamar Bersih', 'Parkir Motor', 'Keamanan 24/7'],
        description: 'Paket standar dengan fasilitas lengkap untuk kenyamanan Anda',
        details: ['Ukuran Kamar: 3x4 meter', 'Tempat Tidur: 2 tempat', 'Lemari Besar', 'Meja Belajar', 'Toilet Pribadi']
    },
    {
        id: 2,
        name: 'Paket Exclusive',
        price: 1200000,
        badge: 'Best Choice',
        Image: 'https://scontent.fplm4-1.fna.fbcdn.net/v/t39.30808-6/441057253_10220299810085093_3007916133931183660_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=103&ccb=1-7&_nc_sid=1d70fc&_nc_eui2=AeFrqtX5kzmSWpJco2z3WK-VpTJNLHLzPTClMk0scvM9MOOOoGvgcX33e6_GxF-MCo7tvqSuCoDg2xa147YvZNwo&_nc_ohc=ESL5bYsrLAYQ7kNvwHxadP4&_nc_oc=Adp4MqpczYB6_O0ong-bGb5glDZGJs62jwnRdE8LiOrMo-yydcKZWQHeWXAs8YMqYuStFXP-AW3LeQvdvJjBusFX&_nc_zt=23&_nc_ht=scontent.fplm4-1.fna&_nc_gid=SVr8zSGltjmUwrZbDuOyDQ&_nc_ss=7b2a8&oh=00_Af4nlAbQJ2ja9VsYPe9gfXaF6I7p4cOmiHpiWYx4ITx5Qw&oe=6A059E8E',
        features: ['Wi-Fi Ultra Cepat', 'AC Pribadi', 'Air Panas Unlimited', 'Kamar Eksklusif', 'Cleaning Service'],
        description: 'Paket premium untuk pengalaman menginap yang luar biasa',
        details: ['Ukuran Kamar: 4x5 meter', 'Tempat Tidur: 1 kasur king size', 'Furniture Mewah', 'Shower Modern', 'TV Layar Datar']
    },
    {
        id: 3,
        name: 'Paket Basic',
        price: 500000,
        badge: 'Terjangkau',
        Image: 'https://scontent.fplm4-1.fna.fbcdn.net/v/t39.30808-6/574626069_122218866002284719_6683683551982924692_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=e06c5d&_nc_eui2=AeH80gIKE__hruX1vB2DoyOIVdEtw7xl14RV0S3DvGXXhBJ8y9FJh7vLauhywcxMkPnKEJ0P6EPjKbMnjVMOdUxK&_nc_ohc=DNvQFziYStAQ7kNvwEO-pAp&_nc_oc=AdqGOYGueTLox9iJSFKkzF0lN3zhFKBtbWVrkKbLidmlyzf_UtNkhreXTP6IriSK799t7PmIaVQI5YTqsvOjtbTm&_nc_zt=23&_nc_ht=scontent.fplm4-1.fna&_nc_gid=NgIxa2dHvpNaqH6ACmzQfQ&_nc_ss=7b2a8&oh=00_Af4ccpj4oYtvUJtmzHM43UGo_Ajuc_FwcZ9OwOvltvKtGw&oe=6A059F9E',
        features: ['Wi-Fi Gratis', 'Air Bersih', 'Keamanan', 'Ruang Bersama', 'Parkir'],
        description: 'Paket terjangkau namun tetap nyaman untuk mahasiswa',
        details: ['Ukuran Kamar: 2.5x3.5 meter', 'Tempat Tidur: 1', 'Lemari Kecil', 'Toilet Bersama', 'Ventilasi Baik']
    }
];

let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let users = JSON.parse(localStorage.getItem('users')) || [];
let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
let selectedPackage = null;

// Expose globals for inline handlers (onclick/onsubmit)
window.showHome = showHome;
window.showPackages = showPackages;
window.showBookings = showBookings;
window.showTracking = showTracking;
window.showLogin = showLogin;
window.showRegister = showRegister;
window.logout = logout;
window.startBooking = startBooking;
window.handleRegister = handleRegister;
window.handleLogin = handleLogin;
window.handleBooking = handleBooking;
window.cancelBooking = cancelBooking;
window.confirmBooking = confirmBooking;
window.showDetail = showDetail;

// INITIALIZATION
window.addEventListener('DOMContentLoaded', function () {
    updateUI();
    loadPackages();

    const bookingDuration = document.getElementById('booking-duration');
    if (bookingDuration) bookingDuration.addEventListener('change', calculateTotal);
});

function updateUI() {
    const isLoggedIn = currentUser !== null;

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) logoutBtn.style.display = isLoggedIn ? 'block' : 'none';

    const loginNav = document.getElementById('login-nav');
    if (loginNav) loginNav.style.display = isLoggedIn ? 'none' : 'block';

    const registerNav = document.getElementById('register-nav');
    if (registerNav) registerNav.style.display = isLoggedIn ? 'none' : 'block';

    const bookingsNav = document.getElementById('bookings-nav');
    if (bookingsNav) bookingsNav.style.display = isLoggedIn ? 'block' : 'none';

    const trackingNav = document.getElementById('tracking-nav');
    if (trackingNav) trackingNav.style.display = isLoggedIn ? 'block' : 'none';

    const userInfo = document.getElementById('user-info');
    if (userInfo) userInfo.style.display = isLoggedIn ? 'flex' : 'none';

    const usernameDisplay = document.getElementById('username-display');
    if (isLoggedIn && usernameDisplay) usernameDisplay.textContent = currentUser.name;
}

function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    const sec = document.getElementById(sectionId);
    if (sec) sec.classList.add('active');

    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    if (event && event.target) event.target.classList.add('active');

    window.scrollTo(0, 0);
}

function showHome() {
    if (event) event.preventDefault();

    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('home-section').classList.add('active');

    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.nav-btn')[0].classList.add('active');
}

function showLogin() {
    if (event) event.preventDefault();
    if (currentUser) return;

    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('login-section').classList.add('active');

    const loginAlert = document.getElementById('login-alert');
    if (loginAlert) loginAlert.innerHTML = '';
}

function showRegister() {
    if (event) event.preventDefault();
    if (currentUser) return;

    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('register-section').classList.add('active');

    const registerAlert = document.getElementById('register-alert');
    if (registerAlert) registerAlert.innerHTML = '';
}

function showPackages() {
    if (event) event.preventDefault();

    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('packages-section').classList.add('active');

    loadPackages();
}

function showDetail(packageId) {
    selectedPackage = packages.find(p => p.id === packageId);
    if (!selectedPackage) return;

    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('detail-section').classList.add('active');

    document.getElementById('detail-name').textContent = selectedPackage.name;
    document.getElementById('detail-price').textContent = `Rp ${selectedPackage.price.toLocaleString('id-ID')}/bulan`;

    const detailFeatures = document.getElementById('detail-features');
    if (detailFeatures) {
        detailFeatures.innerHTML = selectedPackage.details.map(detail => `
            <div class="feature-item">
                <h3>✓ ${detail.split(':')[0]}</h3>
                <p>${detail.split(':')[1] || ''}</p>
            </div>
        `).join('');
    }

    window.scrollTo(0, 0);
}

function showBookings() {
    if (!currentUser) {
        showLogin();
        return;
    }

    if (event) event.preventDefault();

    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('bookings-section').classList.add('active');

    loadBookings();
}

function showTracking() {
    if (!currentUser) {
        showLogin();
        return;
    }

    if (event) event.preventDefault();

    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('tracking-section').classList.add('active');

    loadTracking();
}

function startBooking() {
    if (!currentUser) {
        document.getElementById('booking-must-login').style.display = 'block';
        document.getElementById('booking-form').style.display = 'none';
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.getElementById('booking-section').classList.add('active');
        return;
    }

    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('booking-section').classList.add('active');

    document.getElementById('booking-must-login').style.display = 'none';
    document.getElementById('booking-form').style.display = 'block';

    document.getElementById('booking-package').value = selectedPackage ? selectedPackage.name : '';
    document.getElementById('booking-checkin').value = new Date().toISOString().split('T')[0];
    document.getElementById('booking-duration').value = 1;

    calculateTotal();
}

function handleRegister(e) {
    e.preventDefault();

    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const phone = document.getElementById('register-phone').value;
    const password = document.getElementById('register-password').value;
    const confirm = document.getElementById('register-confirm').value;

    if (password !== confirm) {
        showAlert('register-alert', 'Password tidak cocok!', 'error');
        return;
    }

    if (users.some(u => u.email === email)) {
        showAlert('register-alert', 'Email sudah terdaftar!', 'error');
        return;
    }

    users.push({ email, password, name, phone });
    localStorage.setItem('users', JSON.stringify(users));

    showAlert('register-alert', 'Pendaftaran berhasil! Silakan login.', 'success');

    setTimeout(() => showLogin(), 1500);
}

function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        showAlert('login-alert', 'Email atau password salah!', 'error');
        return;
    }

    currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));

    showAlert('login-alert', 'Login berhasil!', 'success');
    updateUI();

    setTimeout(() => showHome(), 1500);
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUI();
    showHome();
}

function calculateTotal() {
    const duration = parseInt(document.getElementById('booking-duration').value) || 1;
    const price = selectedPackage ? selectedPackage.price : 0;
    const total = price * duration;
    document.getElementById('booking-total').textContent = `Rp ${total.toLocaleString('id-ID')}`;
}

function handleBooking(e) {
    e.preventDefault();

    if (!currentUser) {
        showAlert('booking-alert', 'Anda harus login terlebih dahulu!', 'error');
        return;
    }

    const duration = parseInt(document.getElementById('booking-duration').value);
    const total = selectedPackage.price * duration;

    const booking = {
        id: Date.now(),
        userId: currentUser.email,
        packageName: document.getElementById('booking-package').value,
        packageId: selectedPackage.id,
        checkin: document.getElementById('booking-checkin').value,
        duration,
        room: document.getElementById('booking-room').value,
        // notes: document.getElementById('booking-notes').value,
        date: new Date().toLocaleDateString('id-ID'),
        status: 'Pending',
        total
    };

    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));

    showAlert('booking-alert', '✓ Pemesanan berhasil! Tunggu konfirmasi admin.', 'success');
    setTimeout(() => showBookings(), 1500);
}

function cancelBooking(bookingId) {
    if (!confirm('Apakah Anda yakin ingin membatalkan pemesanan ini?')) return;

    bookings = bookings.filter(b => b.id !== bookingId);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    loadBookings();
}

function confirmBooking(bookingId) {
    const booking = bookings.find(b => b.id === bookingId);
    if (booking) {
        booking.status = 'Confirmed';
        localStorage.setItem('bookings', JSON.stringify(bookings));
        loadBookings();
    }
}

function loadPackages() {
    const grid = document.getElementById('packages-grid');
    if (!grid) return;

    grid.innerHTML = packages.map(pkg => `
        <div class="package-card" onclick="showDetail(${pkg.id})">
            <div class="package-header">
                <span class="package-name">${pkg.name}</span>
                <span class="package-badge">${pkg.badge}</span>
            </div>
            <div class="package-price">Rp ${pkg.price.toLocaleString('id-ID')}<span>/bulan</span></div>
            <ul class="package-features">
                ${pkg.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
            <button class="package-action" onclick="showDetail(${pkg.id})">Lihat Detail</button>
        </div>
    `).join('');
}

function loadBookings() {
    const container = document.getElementById('bookings-container');
    if (!container) return;

    const userBookings = bookings.filter(b => b.userId === currentUser.email);

    if (userBookings.length === 0) {
        container.innerHTML = '<div class="empty-state"><h2>Belum ada pemesanan</h2><p>Mulai booking paket kost favorit Anda sekarang!</p></div>';
        return;
    }

    container.innerHTML = '<div class="bookings-list">' + userBookings.map(booking => `
        <div class="booking-item">
            <div class="booking-info">
                <h3>${booking.packageName}</h3>
                <p>💅 Check-in: ${booking.checkin}</p>
                <p>🏠 Kamar: ${booking.room}</p>
                <p>⏱️ Durasi: ${booking.duration} bulan</p>
                <p>💰 Total: Rp ${booking.total.toLocaleString('id-ID')}</p>
                <p style="font-size: 0.8rem; color: #999;">Dipesan: ${booking.date}</p>
            </div>
            <div style="display: flex; gap: 1rem; flex-direction: column; align-items: flex-end;">
                <span class="booking-status status-${booking.status.toLowerCase()}">${booking.status}</span>
                <div class="booking-actions">
                    ${booking.status === 'Pending' ? `<button class="btn-small btn-danger" onclick="cancelBooking(${booking.id})">Batalkan</button>` : ''}
                </div>
            </div>
        </div>
    `).join('') + '</div>';
}

function loadTracking() {
    const container = document.getElementById('tracking-container');
    if (!container) return;

    const userBookings = bookings.filter(b => b.userId === currentUser.email);

    if (userBookings.length === 0) {
        container.innerHTML = '<div class="empty-state"><h2>Tidak ada pemesanan untuk dilacak</h2></div>';
        return;
    }

    const tracking = userBookings.map(booking => {
        const steps = [
            { title: 'Pemesanan Diajukan', status: 'completed', date: booking.date },
            { title: 'Verifikasi Admin', status: booking.status === 'Pending' ? 'pending' : 'completed', date: booking.status !== 'Pending' ? 'Proses' : 'Menunggu' },
            { title: 'Konfirmasi Pembayaran', status: booking.status === 'Completed' ? 'completed' : 'pending', date: 'Segera' },
            { title: 'Check-in Ready', status: booking.status === 'Completed' ? 'completed' : 'pending', date: booking.checkin }
        ];

        return `
            <div style="background: white; border-radius: 12px; padding: 2rem; margin-bottom: 2rem; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                <h3 style="color: #667eea; margin-bottom: 1rem;">${booking.packageName} - ${booking.room}</h3>
                <div class="timeline">
                    ${steps.map((step) => `
                        <div class="timeline-item">
                            <div class="timeline-marker ${step.status}">✓</div>
                            <div class="timeline-content">
                                <h4>${step.title}</h4>
                                <p>${step.date}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = tracking;
}

function showAlert(elementId, message, type) {
    const alertEl = document.getElementById(elementId);
    if (!alertEl) return;
    alertEl.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
}

