(function () {
  const { AIRLINES, FLIGHTS } = window.APP_DATA;
  const UI = window.VietjetUI;
  const Cart = window.VietjetCart;

  UI.initCommon("flights");

  const params = UI.getQueryParams();
  const flightId = params.get("id");
  const initialCabin = params.get("cabin") === "business" ? "business" : "economy";
  const tripType = params.get("tripType") || "oneway";

  const root = document.getElementById("flight-detail-root");
  const flight = FLIGHTS.find((f) => f.id === flightId);

  if (!flight) {
    root.innerHTML = `
      <div class="empty-state">
        <h2>Không tìm thấy thông tin chuyến bay</h2>
        <p>Chuyến bay bạn chọn không tồn tại hoặc đường dẫn chưa chính xác.</p>
        <a href="flights.html" class="btn btn-primary">Quay lại danh sách chuyến bay</a>
      </div>
    `;
    return;
  }

  const airlineObj = AIRLINES.find((a) => a.code === flight.airlineCode);
  const airlineLogo = airlineObj ? airlineObj.logo : "./airlogo_Vietjet-Air.svg";

  let selectedCabin = initialCabin;
  let passengerQty = 1;

  function render() {
    const activeFare = flight.fares[selectedCabin];
    const total = activeFare.price * passengerQty;

    root.innerHTML = `
      <section class="card detail-summary-card">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap;">
          <div style="display: flex; align-items: center; gap: 14px;">
            <img src="${airlineLogo}" alt="${flight.airlineName}" style="height: 36px; width: auto; object-fit: contain;" />
            <div>
              <div style="font-weight: 800; font-size: 1.15rem;">${flight.airlineName} • ${flight.flightNumber}</div>
              <div style="color: var(--text-muted); font-size: 0.9rem;">
                ${tripType === "roundtrip" ? "Vé khứ hồi" : "Vé một chiều"} • ${flight.stopsInfo}
              </div>
            </div>
          </div>
          <span class="badge badge-primary" style="font-size: 0.88rem;">Ngày bay: ${UI.formatDateVN(flight.departDate)}</span>
        </div>

        <div class="detail-specs-grid">
          <div class="spec-item">
            <span class="spec-label">Điểm đi</span>
            <span class="spec-value">${flight.fromCity} (${flight.fromCode})</span>
            <span style="color: var(--text-secondary); font-size: 0.88rem;">Cất cánh: ${flight.departTime}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Điểm đến</span>
            <span class="spec-value">${flight.toCity} (${flight.toCode})</span>
            <span style="color: var(--text-secondary); font-size: 0.88rem;">Hạ cánh: ${flight.arrivalTime}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Thời gian bay</span>
            <span class="spec-value">${flight.durationText}</span>
            <span style="color: var(--text-secondary); font-size: 0.88rem;">${flight.stopsInfo}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Loại máy bay</span>
            <span class="spec-value">${flight.aircraft}</span>
            <span style="color: var(--text-secondary); font-size: 0.88rem;">Hãng khai thác: ${flight.airlineCode}</span>
          </div>
        </div>
      </section>

      <h2 class="section-title" style="margin-bottom: 16px;">Chọn Giá Vé & Hạng Dịch Vụ</h2>

      <div class="fare-cards-grid">
        <!-- Hạng Phổ Thông -->
        <div class="card fare-card ${selectedCabin === "economy" ? "selected" : ""}" data-select-cabin="economy" role="button" tabindex="0">
          <div class="fare-card-header">
            <div>
              <span class="badge" style="margin-bottom: 6px;">Tiêu chuẩn</span>
              <h3 class="fare-name">${flight.fares.economy.name}</h3>
            </div>
            <div class="fare-price">${UI.formatVND(flight.fares.economy.price)}</div>
          </div>

          <ul class="fare-perks">
            <li><span class="fare-check">✓</span> Hành lý xách tay: <strong>${flight.fares.economy.baggageCarryOn}</strong></li>
            <li><span class="fare-check">✓</span> Hành lý ký gửi: ${flight.fares.economy.baggageChecked}</li>
            <li><span class="fare-check">✓</span> Suất ăn: ${flight.fares.economy.meal}</li>
            <li><span class="fare-check">✓</span> Chọn chỗ: ${flight.fares.economy.seatSelection}</li>
            <li><span class="fare-check">✓</span> Đổi vé: ${flight.fares.economy.changeFee}</li>
            <li><span class="fare-dash">—</span> Phòng chờ thương gia: Không bao gồm</li>
          </ul>

          <button type="button" class="btn ${selectedCabin === "economy" ? "btn-primary" : "btn-outline"}">
            ${selectedCabin === "economy" ? "✓ Đang chọn Hạng Phổ Thông" : "Chọn Hạng Phổ Thông"}
          </button>
        </div>

        <!-- Hạng Thương Gia -->
        <div class="card fare-card business-card ${selectedCabin === "business" ? "selected" : ""}" data-select-cabin="business" role="button" tabindex="0">
          <div class="fare-card-header">
            <div>
              <span class="badge badge-accent" style="margin-bottom: 6px;">★ Ưu tiên cao cấp</span>
              <h3 class="fare-name">${flight.fares.business.name}</h3>
            </div>
            <div class="fare-price">${UI.formatVND(flight.fares.business.price)}</div>
          </div>

          <ul class="fare-perks">
            <li><span class="fare-check">✓</span> Hành lý xách tay: <strong>${flight.fares.business.baggageCarryOn}</strong></li>
            <li><span class="fare-check">✓</span> Hành lý ký gửi: <strong>${flight.fares.business.baggageChecked}</strong></li>
            <li><span class="fare-check">✓</span> Suất ăn: ${flight.fares.business.meal}</li>
            <li><span class="fare-check">✓</span> Chọn chỗ: ${flight.fares.business.seatSelection}</li>
            <li><span class="fare-check">✓</span> Đổi / Hoàn vé: ${flight.fares.business.changeFee} • ${flight.fares.business.refund}</li>
            <li><span class="fare-check">✓</span> Phòng chờ VIP & Ưu tiên làm thủ tục</li>
          </ul>

          <button type="button" class="btn ${selectedCabin === "business" ? "btn-primary" : "btn-outline"}">
            ${selectedCabin === "business" ? "✓ Đang chọn Hạng Thương Gia" : "Chọn Hạng Thương Gia"}
          </button>
        </div>
      </div>

      <section class="card booking-action-bar">
        <div>
          <div style="font-size: 0.88rem; color: var(--text-muted);">Lựa chọn hiện tại</div>
          <div style="font-weight: 800; font-size: 1.05rem;">
            ${flight.fromCode} → ${flight.toCode} • ${activeFare.name}
          </div>
        </div>

        <div style="display: flex; align-items: center; gap: 14px;">
          <span style="font-weight: 600; color: var(--text-secondary);">Số hành khách:</span>
          <div class="qty-stepper">
            <button type="button" id="qty-dec" aria-label="Giảm số lượng">−</button>
            <span id="qty-value">${passengerQty}</span>
            <button type="button" id="qty-inc" aria-label="Tăng số lượng">+</button>
          </div>
        </div>

        <div style="display: flex; align-items: center; gap: 20px; flex-wrap: wrap;">
          <div style="text-align: right;">
            <div style="font-size: 0.82rem; color: var(--text-muted);">Tổng tạm tính</div>
            <div class="price-text" style="font-size: 1.4rem;">${UI.formatVND(total)}</div>
          </div>
          <button type="button" class="btn btn-primary btn-lg" id="add-flight-to-cart">
            Chọn Chuyến Bay & Lưu Vào Giỏ Hàng
          </button>
        </div>
      </section>
    `;

    root.querySelectorAll("[data-select-cabin]").forEach((card) => {
      card.addEventListener("click", () => {
        selectedCabin = card.dataset.selectCabin;
        render();
      });
    });

    document.getElementById("qty-dec").addEventListener("click", () => {
      if (passengerQty > 1) {
        passengerQty -= 1;
        render();
      }
    });

    document.getElementById("qty-inc").addEventListener("click", () => {
      if (passengerQty < 9) {
        passengerQty += 1;
        render();
      }
    });

    document.getElementById("add-flight-to-cart").addEventListener("click", () => {
      const fareObj = flight.fares[selectedCabin];
      Cart.addItem({
        cartItemId: `flight_${flight.id}_${selectedCabin}`,
        type: "flight",
        refId: flight.id,
        title: `${flight.fromCity} (${flight.fromCode}) → ${flight.toCity} (${flight.toCode})`,
        subtitle: `${flight.airlineName} • ${flight.flightNumber} • ${flight.aircraft}`,
        fareClass: selectedCabin,
        fareLabel: fareObj.name,
        departDate: flight.departDate,
        departTime: flight.departTime,
        unitPrice: fareObj.price,
        quantity: passengerQty,
        airlineLogo
      });

      UI.showToast({
        title: "Đã lưu chuyến bay vào Giỏ hàng!",
        message: `${flight.flightNumber} (${fareObj.name}) × ${passengerQty} hành khách.`,
        showCartLink: true
      });
    });
  }

  render();
})();
