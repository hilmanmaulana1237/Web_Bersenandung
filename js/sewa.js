const API_URL = 'http://localhost:8000/api';
const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user') || '{}');

// Pre-fill user data
document.getElementById('nama').value = user.username || '';
document.getElementById('hp').focus(); // Focus on HP

// Get Alat ID from URL
const urlParams = new URLSearchParams(window.location.search);
const alatId = urlParams.get('id');

if (alatId) {
  fetch(`${API_URL}/alat/${alatId}`)
    .then(res => res.json())
    .then(alat => {
      document.getElementById('namaAlat').textContent = alat.nama;
      document.getElementById('hargaAlat').textContent = alat.harga_per_jam;
      window.hargaPerJam = alat.harga_per_jam;
    })
    .catch(err => alert("Alat tidak ditemukan"));
}

// Validasi Form & Submit
async function kirimPenyewaan() {
  const durasi = document.getElementById('durasi').value;
  const hp = document.getElementById('hp').value;
  const nama = document.getElementById('nama').value;

  if (!durasi || !hp || !alatId) {
    return alert("Mohon lengkapi data");
  }

  const total = durasi * window.hargaPerJam;

  try {
    const res = await fetch(`${API_URL}/transaksi`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        alatId,
        durasi,
        total_harga: total,
        nama_penyewa: nama,
        no_hp: hp
      })
    });

    if (res.ok) {
      alert("Penyewaan berhasil dikirim! Menunggu konfirmasi admin.");
      window.location.href = 'riwayat.html';
    } else {
      alert("Gagal mengirim penyewaan");
    }
  } catch (err) {
    console.error(err);
  }
}

// Attach to button (since we removed inline onclick in HTML or need to add it)
// We will modify HTML to use id="btnSewa" or add onclick here
// For now, let's assume I'll update HTML or expose function
window.kirimPenyewaan = kirimPenyewaan;
