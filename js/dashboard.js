const API_URL = 'http://localhost:8000/api';
const role = localStorage.getItem('role');
const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user') || '{}');

document.addEventListener('DOMContentLoaded', () => {
  // Greeting
  const greeting = document.querySelector('.dash-hero-content h1');
  if (greeting && user.username) {
    greeting.innerHTML = `Selamat Datang, <span>${user.username}</span>`;
  }

  // Role Based View
  // Role Based View
  const userDash = document.getElementById("userDashboard");
  const adminDash = document.getElementById("adminDashboard");

  // Reset first (safety)
  if (userDash) userDash.classList.remove('active');
  if (adminDash) adminDash.classList.remove('active');

  if (role === "admin") {
    if (adminDash) adminDash.classList.add('active');
  } else {
    // User Role (or undefined)
    if (userDash) userDash.classList.add('active');
  }

  // Fetch Data
  fetchDashboardData();
});

async function fetchDashboardData() {
  // In a real app, we might have a specific /dashboard/stats endpoint
  // For now, we can infer from fetching alat and transactions if not too heavy
  // Or just fetch basic info. Let's try to mock stats or fetch all if list is small.

  try {
    // Fetch Alat Count
    const resAlat = await fetch(`${API_URL}/alat`);
    const alatData = await resAlat.json();
    const totalAlat = alatData.length;

    // Fetch Trx
    // Only Admin can fetch all, user fetches history
    let totalTrx = 0;
    let activeTrx = 0;

    const endpoint = role === 'admin' ? '/transaksi/all' : '/transaksi/history';
    const resTrx = await fetch(`${API_URL}${endpoint}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const trxData = await resTrx.json();

    totalTrx = trxData.length;
    activeTrx = trxData.filter(t => t.status === 'lunas' || t.status === 'pending').length; // Active/Pending

    updateStats(totalAlat, activeTrx, totalTrx);

  } catch (err) {
    console.log("Dashboard fetch error", err);
  }
}

function updateStats(alat, active, total) {
  // Select elements based on role view
  const scope = role === 'admin' ? '.admin-stats' : '.stats-grid:not(.admin-stats)';
  const container = document.querySelector(scope);

  if (!container) return;

  // This depends on fixed HTML structure. 
  // Assuming stat-number elements are in order: Total Alat, Sewa Aktif, Total Riwayat
  const numbers = container.querySelectorAll('.stat-number');
  if (numbers.length >= 3) {
    numbers[0].textContent = alat;
    numbers[1].textContent = active;
    numbers[2].textContent = total;
  }
}
