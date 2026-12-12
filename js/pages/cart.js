(function () {
  const UI = window.VietjetUI;
  const Cart = window.VietjetCart;

  UI.initCommon("cart");

  const root = document.getElementById("cart-page-root");
  const modal = document.getElementById("checkout-modal");
  const checkoutForm = document.getElementById("checkout-form");
  const closeModalBtn = document.getElementById("close-checkout-modal");

  function render() {
    const items = Cart.getItems();
    const total = Cart.getTotal();

    if (items.length === 0) {
      root.innerHTML = `
        <div class="empty-state">
          <div style="font-size: 2.5rem;">🛒</div>
          <h2>Giỏ hàng của bạn đang trống</h2>
          <p>Hãy chọn chuyến bay hoặc tour du lịch yêu thích để lưu vào giỏ hàng nhé.</p>
          <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
            <a href="flights.html" class="btn btn-primary">Tìm chuyến bay</a>
            <a href="tours.html" class="btn btn-outline">Khám phá Tour du lịch</a>
          </div>
        </div>
      `;
      return;
    }

    root.innerHTML = `
      <div class="cart-layout">
        <div class="cart-items-list">
          ${items
            .map((item) => {
              const isFlight = item.type === "flight";
              const thumbSrc = isFlight ? item.airlineLogo : item.thumbnail;
              const detailLink = isFlight
                ? `flight-detail.html?id=${encodeURIComponent(item.refId)}&cabin=${encodeURIComponent(
                    item.fareClass || "economy"
                  )}`
                : `tour-detail.html?id=${encodeURIComponent(item.refId)}`;

              return `
              <article class="card cart-item-card">
                <img src="${thumbSrc}" alt="${item.title}" class="cart-item-thumb ${isFlight ? "is-logo" : ""}" />
                <div class="cart-item-info">
                  <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 4px;">
                    <span class="badge ${isFlight ? "badge-primary" : "badge-accent"}">
                      ${isFlight ? "Chuyến bay" : "Tour du lịch"}
                    </span>
                    ${item.fareLabel ? `<span class="badge">${item.fareLabel}</span>` : ""}
                  </div>
                  <h3 style="margin: 0 0 4px; font-size: 1.05rem;">
                    <a href="${detailLink}">${item.title}</a>
                  </h3>
                  <div style="font-size: 0.86rem; color: var(--text-secondary);">
                    ${item.subtitle}
                  </div>
                  <div style="font-size: 0.84rem; color: var(--text-muted); margin-top: 2px;">
                    Khởi hành: ${UI.formatDateVN(item.departDate)} • ${item.departTime}
                  </div>
                </div>

                <div class="cart-item-actions">
                  <div class="price-text" style="font-size: 1.15rem;">
                    ${UI.formatVND(item.unitPrice * item.quantity)}
                  </div>
                  <div class="qty-stepper">
                    <button type="button" data-cart-dec="${item.cartItemId}" aria-label="Giảm">−</button>
                    <span>${item.quantity}</span>
                    <button type="button" data-cart-inc="${item.cartItemId}" aria-label="Tăng">+</button>
                  </div>
                  <button type="button" class="filter-reset-btn" data-cart-remove="${item.cartItemId}">
                    Xóa
                  </button>
                </div>
              </article>
            `;
            })
            .join("")}
        </div>

        <aside class="card tour-booking-box">
          <h2 style="margin: 0 0 16px; font-size: 1.15rem;">Tóm tắt thanh toán</h2>
          <div style="display: flex; justify-content: space-between; margin-bottom: 10px; color: var(--text-secondary);">
            <span>Số lượng mục đặt:</span>
            <strong>${Cart.getCount()} khách / vé</strong>
          </div>
          <div style="display: flex; justify-content: space-between; padding-top: 14px; border-top: 1px solid var(--border-light); margin-bottom: 20px;">
            <span style="font-weight: 700;">Tổng thanh toán:</span>
            <span class="price-text" style="font-size: 1.45rem;">${UI.formatVND(total)}</span>
          </div>

          <button type="button" class="btn btn-primary btn-lg" id="open-checkout-btn" style="width: 100%;">
            Tiến hành đặt chỗ
          </button>
          <button type="button" class="btn btn-ghost" id="clear-cart-btn" style="width: 100%; margin-top: 10px;">
            Xóa toàn bộ giỏ hàng
          </button>
        </aside>
      </div>
    `;

    root.querySelectorAll("[data-cart-dec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.cartDec;
        const found = Cart.getItems().find((i) => i.cartItemId === id);
        if (found) {
          Cart.updateQuantity(id, found.quantity - 1);
          render();
        }
      });
    });

    root.querySelectorAll("[data-cart-inc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.cartInc;
        const found = Cart.getItems().find((i) => i.cartItemId === id);
        if (found) {
          Cart.updateQuantity(id, found.quantity + 1);
          render();
        }
      });
    });

    root.querySelectorAll("[data-cart-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Cart.removeItem(btn.dataset.cartRemove);
        render();
      });
    });

    document.getElementById("clear-cart-btn").addEventListener("click", () => {
      Cart.clearCart();
      render();
    });

    document.getElementById("open-checkout-btn").addEventListener("click", () => {
      modal.classList.add("open");
    });
  }

  closeModalBtn.addEventListener("click", () => {
    modal.classList.remove("open");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });

  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cust-name").value.trim();
    const code = "VJ" + Math.floor(100000 + Math.random() * 900000);
    modal.classList.remove("open");
    Cart.clearCart();
    render();
    UI.showToast({
      title: `Đặt chỗ thành công! Mã đơn: ${code}`,
      message: `Cảm ơn ${name}. Xác nhận đã được ghi nhận (chế độ demo không backend).`
    });
  });

  render();
})();
