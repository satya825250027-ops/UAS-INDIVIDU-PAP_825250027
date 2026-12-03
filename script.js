// Tombol scroll-up (kiri layar): muncul setelah halaman di-scroll
const scrollUp = document.getElementById("scrollUp");
window.addEventListener("scroll", function () {
  scrollUp.classList.toggle("show", window.scrollY > 300);
});
scrollUp.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Counter angka: berjalan saat bagian terlihat di layar
const counters = document.querySelectorAll(".counter");
function runCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const step = Math.max(1, Math.ceil(target / 100));
  let now = 0;
  const timer = setInterval(function () {
    now += step;
    if (now >= target) { now = target; clearInterval(timer); }
    el.textContent = now.toLocaleString("en-US");
  }, 20);
}
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) { runCounter(e.target); observer.unobserve(e.target); }
  });
}, { threshold: 0.5 });
counters.forEach(function (c) { observer.observe(c); });

// Form chat (modal): tutup modal setelah pesan "terkirim"
document.getElementById("chatForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Terima kasih, pesan Anda sudah terkirim!");
  this.reset();
  bootstrap.Modal.getInstance(document.getElementById("chatModal")).hide();
});

// Form pencarian
document.querySelector(".search-box .btn-cyan").addEventListener("click", function () {
  document.getElementById("fleet").scrollIntoView({ behavior: "smooth" });
});
