const API_URL = 'http://localhost:8000/api';
const role = localStorage.getItem('role');
const token = localStorage.getItem('token');

document.addEventListener('DOMContentLoaded', () => {
  fetchRiwayat();
  setupAdminView();
});

function setupAdminView() {
  if (role === 'admin') {
    document.getElementById('adminDashboard')?.classList.remove('hidden');
    // Admin might have specific stats or header controls
  } else {
    // User view - table only, remove admin specific stats if any
    document.querySelector('.admin-stats')?.remove();
  }
}

async function fetchRiwayat() {
  try {
    const endpoint = role === 'admin' ? '/transaksi/all' : '/transaksi/history';
    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();

    renderTable(data);
  } catch (error) {
    console.error('Error fetching riwayat:', error);
  }
}

function renderTable(data) {
  const tbody = document.querySelector('tbody'); // Generic selector, valid for riwayat.html
  if (!tbody) return;

  tbody.innerHTML = '';

  if (data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;">Belum ada riwayat transaksi.</td></tr>';
    return;
  }

  data.forEach(trx => {
    let aksi = '';
    if (role === 'admin') {
      if (trx.status === 'pending') {
        aksi = `<button class="btn-primary" onclick="updateStatus(${trx.id}, 'lunas')">Konfirmasi</button>`;
      } else if (trx.status === 'lunas') { // Or 'active'
        aksi = `<button class="btn-secondary" onclick="updateStatus(${trx.id}, 'selesai')">Selesai</button>`;
      } else {
        aksi = '-';
      }
    } else {
      aksi = `<a href="#" class="link-more">Detail</a>`;
    }

    const badgeClass = trx.status === 'pending' ? 'pending' : (trx.status === 'selesai' ? 'selesai' : 'aktif');
    const formattedDate = new Date(trx.createdAt).toLocaleDateString();

    tbody.innerHTML += `
        <tr>
          <td>${trx.nama_penyewa || trx.user?.username || 'User'}</td>
          <td>${trx.no_hp || '-'}</td>
          <td>${trx.alat?.nama || 'Alat'}</td>
          <td>${trx.durasi} Jam</td>
          <td>Rp ${trx.total_harga?.toLocaleString('id-ID')}</td>
          <td>${trx.bukti_pembayaran ? 'Ada' : '-'}</td>
          <td><span class="badge ${badgeClass}">${trx.status}</span></td>
          <td>${aksi}</td>
        </tr>
      `;
  });
}

window.updateStatus = async (id, status) => {
  if (!confirm(`Ubah status menjadi ${status}?`)) return;

  try {
    const res = await fetch(`${API_URL}/transaksi/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ status })
    });

    if (res.ok) {
      alert('Status berhasil diupdate');
      fetchRiwayat();
    } else {
      alert('Gagal update status');
    }
  } catch (err) {
    console.error(err);
  }
};
