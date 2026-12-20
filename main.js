// Konfigurasi harga layanan (mulai dari Rp 100.000)
const PRICING = [
  { id: 'care', name: 'Nail Care (Manicure / Pedicure)', note: 'Perapian kuku & kutikula higienis', price: 100000 },
  { id: 'treatment', name: 'Nail Treatment', note: 'Strengthening, nutrisi & perbaikan kuku', price: 115000 },
  { id: 'gel', name: 'Gel Polish', note: 'Warna solid / burgundy glossy tahan lama', price: 135000 },
  { id: 'art', name: 'Nail Art (Custom & Trendy)', note: 'Motif garis, mutiara, atau aksen emas', price: 185000 },
  { id: 'extension', name: 'Nail Extension (Gel / Acrylic)', note: 'Pemanjangan kuku presisi & natural', price: 240000 },
  { id: 'couture', name: 'Atelier 3D Couture Set', note: 'Bunga 3D, pita transparan & chrome', price: 320000 }
];

const formatIDR = (num) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(num);

// Render daftar harga & dropdown reservasi
const priceListContainer = document.getElementById('priceListContainer');
const serviceSelect = document.getElementById('serviceSelect');

if (priceListContainer) {
  priceListContainer.innerHTML = PRICING.map(
    (item) => `
      <div class="price-row">
        <div>
          <strong>${item.name}</strong>
          <span>${item.note}</span>
        </div>
        <div class="price-amount">Mulai ${formatIDR(item.price)}</div>
      </div>
    `
  ).join('');
}

if (serviceSelect) {
  serviceSelect.innerHTML =
    '<option value="">Pilih Layanan</option>' +
    PRICING.map(
      (item, idx) =>
        `<option value="${item.price}" ${idx === 0 ? 'selected' : ''}>${item.name} — Mulai ${formatIDR(item.price)}</option>`
    ).join('');
}

// Kalkulator estimasi harga + add-on
const addonChecks = document.querySelectorAll('.addon-check');
const estimatedPrice = document.getElementById('estimatedPrice');

function updateEstimate() {
  if (!serviceSelect || !estimatedPrice) return;
  const base = Number(serviceSelect.value || 0);
  const addons = Array.from(addonChecks)
    .filter((cb) => cb.checked)
    .reduce((sum, cb) => sum + Number(cb.value), 0);
  estimatedPrice.textContent = formatIDR(base + addons);
}

serviceSelect?.addEventListener('change', updateEstimate);
addonChecks.forEach((cb) => cb.addEventListener('change', updateEstimate));
updateEstimate();

// Filter Galeri
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    galleryItems.forEach((item) => {
      const match = filter === 'all' || item.dataset.category === filter;
      item.classList.toggle('hidden', !match);
    });
  });
});

// Lightbox Modal
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');

galleryItems.forEach((item) => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    if (!img || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = item.dataset.caption || img.alt;
    openModal('lightboxModal');
  });
});

// Modal helpers
function openModal(id) {
  document.getElementById(id)?.classList.add('open');
}

function closeModal(id) {
  document.getElementById(id)?.classList.remove('open');
}

function closeOnBackdrop(event, id) {
  if (event.target.id === id) closeModal(id);
}

// Booking Form submit
const bookingForm = document.getElementById('bookingForm');
const bookingStatus = document.getElementById('bookingStatus');

bookingForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const totalText = estimatedPrice ? estimatedPrice.textContent : formatIDR(PRICING[0].price);
  if (bookingStatus) {
    bookingStatus.textContent = `Permintaan reservasi tercatat (${totalText}). Tim Doucher Nail Atelier akan mengonfirmasi jadwal Anda.`;
  }
  e.target.reset();
  if (serviceSelect) serviceSelect.value = String(PRICING[0].price);
  updateEstimate();
});