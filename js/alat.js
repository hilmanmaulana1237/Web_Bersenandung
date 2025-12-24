const API_URL = 'http://localhost:8000/api';
const role = localStorage.getItem('role');
const token = localStorage.getItem('token');

// Load Data
document.addEventListener('DOMContentLoaded', () => {
  // === STRICT VIEW SEPARATION ===
  const userSection = document.getElementById("userDashboard");
  const adminSection = document.getElementById("adminDashboard");

  // Reset
  if (userSection) userSection.classList.remove('active');
  if (adminSection) adminSection.classList.remove('active');

  // Debug Role
  console.log("Current Role:", role);
  // alert("Debug Role: " + role); // Uncomment if needed for extreme debugging

  if (role === 'admin') {
    if (adminSection) adminSection.classList.add('active');
    renderAdminTable();
  } else {
    // Default to User if not admin
    if (userSection) userSection.classList.add('active');
    renderUserTable();
  }
});

// Fetch Alat function is now split to support specific rendering if needed, 
// but we keep the fetch logic central if possible, or just call it inside render.
async function getAlatData() {
  try {
    const response = await fetch(`${API_URL}/alat`);
    return await response.json();
  } catch (error) {
    console.error('Error fetching alat:', error);
    return [];
  }
}

async function renderAdminTable() {
  const data = await getAlatData();
  const tbody = document.getElementById("tabelAlat");
  if (!tbody) return;

  tbody.innerHTML = "";
  data.forEach(alat => {
    tbody.innerHTML += `
            <tr>
              <td>${alat.nama}</td>
              <td>${alat.kategori}</td>
              <td>${alat.stok}</td>
              <td>Rp ${alat.harga_per_jam.toLocaleString('id-ID')}</td>
              <td>
                <button class="btn-danger" onclick="deleteAlat(${alat.id})">Hapus</button>
                <button class="btn-secondary" onclick="editAlat(${alat.id})">Edit</button>
              </td>
            </tr>
        `;
  });
}

async function renderUserTable() {
  const data = await getAlatData();
  const tbody = document.getElementById("userAlatTable");
  if (!tbody) return;

  tbody.innerHTML = "";
  data.forEach(alat => {
    tbody.innerHTML += `
            <tr>
              <td>${alat.nama}</td>
              <td>${alat.kategori}</td>
              <td>${alat.stok}</td>
              <td>Rp ${alat.harga_per_jam.toLocaleString('id-ID')}</td>
              <td>
                <button class="btn-primary" onclick="sewaAlat(${alat.id})">Sewa</button>
              </td>
            </tr>
        `;
  });
}

function sewaAlat(id) {
  window.location.href = `sewa.html?id=${id}`;
}

// Admin Functions
async function tambahAlat() {
  const nama = document.getElementById('nama').value;
  const kategori = document.getElementById('kategori').value;
  const stok = document.getElementById('stok').value;
  const harga = document.getElementById('harga').value;

  if (!nama || !harga) return alert("Nama dan Harga wajib diisi");

  try {
    const res = await fetch(`${API_URL}/alat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ nama, kategori, stok, harga_per_jam: harga })
    });

  });

  const data = await res.json(); // Get error message if any

  if (res.ok) {
    alert('Alat berhasil ditambahkan!');
    location.reload();
  } else {
    console.error("Tambah Alat Gagal:", data);
    alert('Gagal menambah alat: ' + (data.message || JSON.stringify(data)));
  }
} catch (err) {
  console.error(err);
  alert("Terjadi kesalahan sistem: " + err.message);
}
}

async function deleteAlat(id) {
  if (!confirm("Yakin hapus?")) return;

  await fetch(`${API_URL}/alat/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${token}` }
  });
  location.reload();
}

function editAlat(id) {
  alert("Fitur edit belum diimplementasi di frontend ini (Silakan gunakan Postman atau Hapus & Buat Baru)");
}
