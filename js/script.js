// Toggle class active
const navbarNav = document.querySelector(".navbar-nav");
// Ketika Hamburger Menu diklik

// classList: Properti di JavaScript yang digunakan untuk
// mengakses dan memanipulasi daftar kelas (class)
// yang dimiliki oleh elemen HTML.

// toggle: Metode yang menambahkan kelas
// jika belum ada dan menghilangkan kelas jika sudah ada.
// Dalam kasus tertentu, ini bisa digunakan untuk
// membuat elemen menjadi "aktif" atau "tidak aktif" (active dan inactive).
document.querySelector("#hamburger-menu").onclick = () => {
  navbarNav.classList.toggle("active");
};

// Klik diluar sidebar untuk menghilangkan nav
const hamburger = document.querySelector("#hamburger-menu");

document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});
