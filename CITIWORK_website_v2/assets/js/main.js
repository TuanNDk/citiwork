// Mở/đóng menu trên điện thoại
document.addEventListener("DOMContentLoaded", function () {
  var btn = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", nav.classList.contains("open"));
    });
  }
  // Năm hiện tại ở chân trang
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
