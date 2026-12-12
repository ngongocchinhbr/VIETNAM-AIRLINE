(function () {
  const { AIRLINES, TOURS } = window.APP_DATA;
  const UI = window.VietjetUI;
  const Cart = window.VietjetCart;

  UI.initCommon("tours");

  const params = UI.getQueryParams();
  const tourId = params.get("id");
  const root = document.getElementById("tour-detail-root");
  const tour = TOURS.find((t) => t.id === tourId);

  if (!tour) {
    root.innerHTML = `
      <div class="empty-state">
        <h2>Không tìm thấy thông tin tour</h2>
        <p>Tour du lịch bạn yêu cầu không tồn tại hoặc đường dẫn chưa đúng.</p>
        <a href="tours.html" class="btn btn-primary">Quay lại danh sách tour</a>
      </div>
    `;
    return;
  }

  const airlineObj = AIRLINES.find((a) => a.code === tour.airlineCode);
  const airlineLogo = airlineObj ? airlineObj.logo : "./airlogo_Vietjet-Air.svg";
  let guestQty = 1;

  function render() {
    const total = tour.price * guestQty;

    root.innerHTML = `
      <div class="tour-detail-grid">
        <div>
          <img src="${tour.thumbnail}" alt="${tour.title}" class="tour-hero-img" width="600" height="400" />

          <div class="card detail-summary-card" style="margin-top: 20px;">
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 10px;">
              <span class="badge badge-primary">${tour.durationLabel}</span>
              <span class="badge">${tour.tourOperator}</span>
            </div>
            <h2 style="margin: 0 0 8px; font-size: 1.5rem; font-weight: 800;">${tour.title}</h2>

            <div class="detail-specs-grid">
              <div class="spec-item">
                <span class="spec-label">Điểm đi</span>
                <span class="spec-value">${tour.fromCity} (${tour.fromCode})</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Điểm đến</span>
                <span class="spec-value">${tour.toCity} (${tour.toCode})</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Thời gian bay</span>
                <span class="spec-value">${tour.flightDuration}</span>
                <span style="font-size: 0.85rem; color: var(--text-secondary);">
                  ${UI.formatDateVN(tour.departDate)} • ${tour.departTime}
                </span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Hãng bay & Máy bay</span>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <img src="${airlineLogo}" alt="${tour.airlineName}" style="height: 22px; width: auto; object-fit: contain;" />
                  <span class="spec-value">${tour.airlineName}</span>
                </div>
                <span style="font-size: 0.85rem; color: var(--text-secondary);">${tour.aircraft}</span>
              </div>
            </div>

            <div style="margin-top: 18px; padding-top: 16px; border-top: 1px solid var(--border-light);">
              <div class="spec-label" style="margin-bottom: 8px;">Dịch vụ bao gồm trong tour</div>
              <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                ${tour.services.map((s) => `<span class="badge badge-success">✓ ${s}</span>`).join("")}
              </div>
            </div>
          </div>

          <section style="margin-top: 28px;">
            <h2 class="section-title">Lịch Trình Chuyến Đi</h2>
            <div class="itinerary-list">
              ${tour.itinerary
                .map(
                  (item) => `
                <article class="card itinerary-item">
                  <div class="itinerary-day">Ngày ${item.day}</div>
                  <h3 class="itinerary-title">${item.title}</h3>
                  <p class="itinerary-desc">${item.description}</p>
                </article>
              `
                )
                .join("")}
            </div>
          </section>
        </div>

        <aside class="card tour-booking-box">
          <div style="font-size: 0.85rem; color: var(--text-muted); font-weight: 600;">Giá tour trọn gói</div>
          <div class="price-text" style="font-size: 1.8rem; margin: 4px 0 16px;">
            ${UI.formatVND(tour.price)} <span style="font-size: 0.9rem; font-weight: 500; color: var(--text-muted);">/ khách</span>
          </div>

          <div style="display: flex; flex-direction: column; gap: 10px; padding: 14px; background: var(--bg-subtle); border-radius: 10px; margin-bottom: 18px; font-size: 0.9rem;">
            <div>📅 Khởi hành: <strong>${UI.formatDateVN(tour.departDate)} (${tour.departTime})</strong></div>
            <div>✈ Hãng bay: <strong>${tour.airlineName}</strong></div>
            <div>🛫 Máy bay: <strong>${tour.aircraft}</strong></div>
            <div>🏨 Đơn vị tổ chức: <strong>${tour.tourOperator}</strong></div>
          </div>

          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px;">
            <span style="font-weight: 600;">Số lượng khách:</span>
            <div class="qty-stepper">
              <button type="button" id="tour-qty-dec" aria-label="Giảm số khách">−</button>
              <span id="tour-qty-val">${guestQty}</span>
              <button type="button" id="tour-qty-inc" aria-label="Tăng số khách">+</button>
            </div>
          </div>

          <div style="display: flex; align-items: center; justify-content: space-between; padding-top: 14px; border-top: 1px solid var(--border-light); margin-bottom: 18px;">
            <span style="font-weight: 700;">Tổng cộng:</span>
            <span class="price-text" style="font-size: 1.35rem;">${UI.formatVND(total)}</span>
          </div>

          <button type="button" class="btn btn-primary btn-lg" id="add-tour-to-cart" style="width: 100%;">
            Chọn Tour & Lưu Vào Giỏ Hàng
          </button>
          <a href="tours.html" class="btn btn-ghost" style="width: 100%; margin-top: 10px;">
            ← Xem các tour khác
          </a>
        </aside>
      </div>
    `;

    document.getElementById("tour-qty-dec").addEventListener("click", () => {
      if (guestQty > 1) {
        guestQty -= 1;
        render();
      }
    });

    document.getElementById("tour-qty-inc").addEventListener("click", () => {
      if (guestQty < 15) {
        guestQty += 1;
        render();
      }
    });

    document.getElementById("add-tour-to-cart").addEventListener("click", () => {
      Cart.addItem({
        cartItemId: `tour_${tour.id}`,
        type: "tour",
        refId: tour.id,
        title: tour.title,
        subtitle: `${tour.tourOperator} • ${tour.durationLabel} • ${tour.airlineName}`,
        departDate: tour.departDate,
        departTime: tour.departTime,
        unitPrice: tour.price,
        quantity: guestQty,
        thumbnail: tour.thumbnail
      });

      UI.showToast({
        title: "Đã lưu tour vào Giỏ hàng!",
        message: `${tour.title} × ${guestQty} khách.`,
        showCartLink: true
      });
    });
  }

  render();
})();
