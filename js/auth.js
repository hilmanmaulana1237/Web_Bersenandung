const API_URL = 'http://localhost:8000/api';

// Helper to get element values
const getValue = (id) => document.getElementById(id)?.value;

document.addEventListener('DOMContentLoaded', () => {
  // Handling Register
  const registerBtn = document.getElementById('registerBtn');
  if (registerBtn) {
    registerBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      const name = getValue('name');
      const email = getValue('email');
      const password = getValue('password');

      if (!name || !email || !password) {
        alert('Mohon isi semua field');
        return;
      }

      try {
        const response = await fetch(`${API_URL}/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: name, email, password })
        });

        const data = await response.json();

        if (response.ok) {
          alert('Registrasi berhasil! Silakan login.');
          window.location.href = 'index.html';
        } else {
          alert('Registrasi gagal: ' + (data.message || 'Unknown error'));
        }
      } catch (error) {
        console.error('Error:', error);
        alert('Terjadi kesalahan koneksi.');
      }
    });
  }

  // Handling Login
  const loginBtn = document.getElementById('loginBtn');
  if (loginBtn) {
    loginBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = getValue('email');
      const password = getValue('password');

      if (!email || !password) {
        alert('Mohon isi email dan password');
        return;
      }

      try {
        const response = await fetch(`${API_URL}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('user', JSON.stringify(data.user));
          localStorage.setItem('role', data.user.role);
          localStorage.setItem('isLoggedIn', 'true');
          alert('Login berhasil!');
          window.location.href = 'dashboard.html';
        } else {
          alert('Login gagal: ' + (data.message || 'Email atau password salah'));
        }
      } catch (error) {
        console.error('Error:', error);
        alert('Terjadi kesalahan koneksi.');
      }
    });
  }

  // Handling Logout (Event Delegation for dynamic elements or direct ID)
  // Since navbar.js injects HTML immediately, we can try getting ID, strict check
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.clear();
      window.location.href = 'index.html';
    });
  } else {
    // Fallback for delegation if script order is tricky
    document.body.addEventListener('click', (e) => {
      if (e.target.id === 'logoutBtn') {
        e.preventDefault();
        localStorage.clear();
        window.location.href = 'index.html';
      }
    });
  }

  // Global Auth Guard (Optional but good for UX)
  const protectedPages = ["dashboard.html", "alat.html", "sewa.html", "riwayat.html"];
  const currentPage = window.location.pathname.split("/").pop();
  const token = localStorage.getItem('token');

  if (protectedPages.includes(currentPage) && !token) {
    alert('Anda harus login terlebih dahulu.');
    window.location.href = "index.html";
  }
  if (protectedPages.includes(currentPage) && !token) {
    alert('Anda harus login terlebih dahulu.');
    window.location.href = "index.html";
  }
});

function togglePassword(inputId) {
  const input = document.getElementById(inputId);
  if (input.type === "password") {
    input.type = "text";
  } else {
    input.type = "password";
  }
}
