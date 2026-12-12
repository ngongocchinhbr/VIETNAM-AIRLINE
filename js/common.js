(function () {
  function formatVND(amount) {
    return Number(amount || 0).toLocaleString("vi-VN") + " ₫";
  }

  function formatDateVN(dateStr) {
    if (!dateStr) return "";
    const parts = dateStr.split("-");
    if (parts.length !== 3) return dateStr;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  function getQueryParams() {
    return new URLSearchParams(window.location.search);
  }

  function getTimeSlot(timeStr) {
    const hour = parseInt(String(timeStr || "0").split(":")[0], 10);
    if (hour < 6) return "early_morning"; // 00:00 - 06:00
    if (hour < 12) return "morning";      // 06:00 - 12:00
    if (hour < 18) return "afternoon";    // 12:00 - 18:00
    return "evening";                     // 18:00 - 24:00
  }

  function getTimeSlotLabel(slot) {
    const labels = {
      early_morning: "Sáng sớm (00:00 - 06:00)",
      morning: "Buổi sáng (06:00 - 12:00)",
      afternoon: "Buổi chiều (12:00 - 18:00)",
      evening: "Buổi tối (18:00 - 24:00)"
    };
    return labels[slot] || slot;
  }

  function renderHeader(activePage) {
    const headerEl = document.getElementById("site-header");
    if (!headerEl) return;

    const count = window.VietjetCart ? window.VietjetCart.getCount() : 0;

    headerEl.innerHTML = `
      <div class="container header-inner">
        <a href="index.html" class="brand-logo" aria-label="Vietjet Trang chủ">
          <img src="./airlogo_Vietjet-Air.svg" alt="Vietjet Logo" />
          <span>Vietjet</span>
        </a>

        <nav class="main-nav" id="main-nav" aria-label="Điều hướng chính">
          <a href="index.html" class="nav-link ${activePage === "home" ? "active" : ""}">Trang chủ</a>
          <a href="flights.html" class="nav-link ${activePage === "flights" ? "active" : ""}">Chuyến bay</a>
          <a href="tours.html" class="nav-link ${activePage === "tours" ? "active" : ""}">Tour du lịch</a>
        </nav>

        <div class="header-actions">
          <a href="cart.html" class="cart-btn ${activePage === "cart" ? "active" : ""}" aria-label="Giỏ hàng">
            <span>🛒</span>
            <span class="cart-label">Giỏ hàng</span>
            <span class="cart-badge" id="header-cart-badge">${count}</span>
          </a>
          <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Mở menu">
            ☰
          </button>
        </div>
      </div>
    `;

    const menuBtn = document.getElementById("mobile-menu-btn");
    const nav = document.getElementById("main-nav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", function () {
        nav.classList.toggle("open");
      });
    }
  }

  function renderFooter() {
    const footerEl = document.getElementById("site-footer");
    if (!footerEl) return;

    footerEl.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="index.html" class="brand-logo" style="margin-bottom: 12px;">
              <img src="./airlogo_Vietjet-Air.svg" alt="Vietjet" />
              <span>Vietjet</span>
            </a>
            <p style="color: var(--text-secondary); font-size: 0.9rem; margin: 0;">
              Nền tảng tìm kiếm vé máy bay và tour du lịch trọn gói với mức giá minh bạch, nhanh chóng và tiện lợi.
            </p>
          </div>
          <div>
            <h3 class="footer-title">Khám phá</h3>
            <ul class="footer-links">
              <li><a href="index.html">Trang chủ</a></li>
              <li><a href="flights.html">Tìm chuyến bay</a></li>
              <li><a href="tours.html">Tour du lịch nổi bật</a></li>
              <li><a href="cart.html">Giỏ hàng của bạn</a></li>
            </ul>
          </div>
          <div>
            <h3 class="footer-title">Hãng bay đối tác</h3>
            <ul class="footer-links">
              <li><a href="flights.html?airline=VJ">VietJet Air</a></li>
              <li><a href="flights.html?airline=VN">Vietnam Airlines</a></li>
              <li><a href="flights.html?airline=SQ">Singapore Airlines</a></li>
              <li><a href="flights.html?airline=QH">Bamboo Airways</a></li>
            </ul>
          </div>
          <div>
            <h3 class="footer-title">Hỗ trợ khách hàng</h3>
            <ul class="footer-links">
              <li>Hotline: <strong>1900 1886</strong></li>
              <li>Email: support@vietjet-travel.vn</li>
              <li>Thời gian: 07:00 – 22:00 hàng ngày</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 Vietjet Travel & Flights. Demo Website HTML/CSS/JS thuần.</span>
          <span>Màu nhận diện: #ee1d23 • Giao diện sáng</span>
        </div>
      </div>
    `;
  }

  function updateCartBadge() {
    const badge = document.getElementById("header-cart-badge");
    if (badge && window.VietjetCart) {
      badge.textContent = String(window.VietjetCart.getCount());
    }
  }

  function showToast({ title, message, type = "success", showCartLink = false }) {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast ${type === "error" ? "toast-error" : ""}`;
    toast.innerHTML = `
      <div class="toast-title">${title}</div>
      <div class="toast-body">${message}</div>
      ${
        showCartLink
          ? `<div class="toast-actions">
               <a href="cart.html" class="btn btn-primary btn-sm">Xem Giỏ Hàng</a>
               <button type="button" class="btn btn-ghost btn-sm toast-close-btn">Đóng</button>
             </div>`
          : ""
      }
    `;

    container.appendChild(toast);

    const closeBtn = toast.querySelector(".toast-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => toast.remove());
    }

    setTimeout(() => {
      if (toast.parentElement) toast.remove();
    }, 4500);
  }

  function initCommon(activePage) {
    renderHeader(activePage);
    renderFooter();
    window.addEventListener("vietjet:cart-updated", updateCartBadge);
  }

  window.VietjetUI = {
    initCommon,
    formatVND,
    formatDateVN,
    getQueryParams,
    getTimeSlot,
    getTimeSlotLabel,
    showToast,
    updateCartBadge
  };
})();
