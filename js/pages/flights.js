(function () {
  const { AIRLINES, AIRPORTS, FLIGHTS } = window.APP_DATA;
  const UI = window.VietjetUI;

  UI.initCommon("flights");

  const params = UI.getQueryParams();
  const state = {
    sortPrice: "price_asc",
    tripType: params.get("tripType") || "all",
    stopTypes: [],
    airlines: params.get("airline") ? [params.get("airline")] : [],
    timeSlots: [],
    cabinClass: params.get("cabin") || "economy",
    from: params.get("from") || "",
    to: params.get("to") || "",
    departDate: params.get("departDate") || "",
    returnDate: params.get("returnDate") || ""
  };

  function getAirportName(code) {
    const ap = AIRPORTS.find((a) => a.code === code);
    return ap ? `${ap.city} (${ap.code})` : code;
  }

  function getAirlineLogo(code) {
    const al = AIRLINES.find((a) => a.code === code);
    return al ? al.logo : "./airlogo_Vietjet-Air.svg";
  }

  function renderAirlineFilters() {
    const container = document.getElementById("filter-airlines-list");
    if (!container) return;

    container.innerHTML = AIRLINES.map(
      (al) => `
      <label class="filter-option">
        <input type="checkbox" name="airline" value="${al.code}" ${
        state.airlines.includes(al.code) ? "checked" : ""
      } />
        <span>${al.name}</span>
      </label>
    `
    ).join("");
  }

  function syncSidebarInputs() {
    const sortRadio = document.querySelector(`input[name="sortPrice"][value="${state.sortPrice}"]`);
    if (sortRadio) sortRadio.checked = true;

    const tripRadio = document.querySelector(`input[name="tripType"][value="${state.tripType}"]`);
    if (tripRadio) tripRadio.checked = true;

    const cabinRadio = document.querySelector(`input[name="cabinClass"][value="${state.cabinClass}"]`);
    if (cabinRadio) cabinRadio.checked = true;

    document.querySelectorAll('input[name="stopType"]').forEach((el) => {
      el.checked = state.stopTypes.includes(el.value);
    });

    document.querySelectorAll('input[name="airline"]').forEach((el) => {
      el.checked = state.airlines.includes(el.value);
    });

    document.querySelectorAll('input[name="timeSlot"]').forEach((el) => {
      el.checked = state.timeSlots.includes(el.value);
    });
  }

  function renderBannerAndChips() {
    const summaryEl = document.getElementById("flights-route-summary");
    const chipsEl = document.getElementById("flight-active-chips");

    if (state.from && state.to) {
      summaryEl.textContent = `Hành trình: ${getAirportName(state.from)} → ${getAirportName(state.to)}${
        state.departDate ? " • Ngày đi: " + UI.formatDateVN(state.departDate) : ""
      }${state.returnDate ? " • Ngày về: " + UI.formatDateVN(state.returnDate) : ""}`;
    } else if (state.airlines.length === 1) {
      const al = AIRLINES.find((a) => a.code === state.airlines[0]);
      summaryEl.textContent = `Đang hiển thị các chuyến bay của hãng ${al ? al.name : state.airlines[0]}.`;
    } else {
      summaryEl.textContent = "Khám phá tất cả các chuyến bay nội địa và quốc tế với mức giá cạnh tranh.";
    }

    const chips = [];
    if (state.from && state.to) {
      chips.push({
        key: "route",
        label: `Tuyến: ${state.from} → ${state.to}`
      });
    }
    if (state.tripType !== "all") {
      chips.push({
        key: "tripType",
        label: state.tripType === "roundtrip" ? "Vé khứ hồi" : "Vé một chiều"
      });
    }
    state.airlines.forEach((code) => {
      const al = AIRLINES.find((a) => a.code === code);
      chips.push({
        key: `airline:${code}`,
        label: al ? al.name : code
      });
    });

    chipsEl.innerHTML = chips
      .map(
        (c) => `
      <button type="button" class="badge badge-primary" data-clear-chip="${c.key}" style="cursor: pointer;">
        ${c.label} ✕
      </button>
    `
      )
      .join("");

    chipsEl.querySelectorAll("[data-clear-chip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.clearChip;
        if (key === "route") {
          state.from = "";
          state.to = "";
          state.departDate = "";
          state.returnDate = "";
        } else if (key === "tripType") {
          state.tripType = "all";
        } else if (key.startsWith("airline:")) {
          const code = key.split(":")[1];
          state.airlines = state.airlines.filter((c) => c !== code);
        }
        syncSidebarInputs();
        applyFiltersAndRender();
      });
    });
  }

  function applyFiltersAndRender() {
    let list = FLIGHTS.slice();

    if (state.from) {
      list = list.filter((f) => f.fromCode === state.from);
    }
    if (state.to) {
      list = list.filter((f) => f.toCode === state.to);
    }
    if (state.tripType !== "all") {
      list = list.filter((f) => f.tripTypes.includes(state.tripType));
    }
    if (state.stopTypes.length > 0) {
      list = list.filter((f) => state.stopTypes.includes(f.stopType));
    }
    if (state.airlines.length > 0) {
      list = list.filter((f) => state.airlines.includes(f.airlineCode));
    }
    if (state.timeSlots.length > 0) {
      list = list.filter((f) => state.timeSlots.includes(UI.getTimeSlot(f.departTime)));
    }

    const cabinKey = state.cabinClass === "business" ? "business" : "economy";
    list.sort((a, b) => {
      const priceA = a.fares[cabinKey].price;
      const priceB = b.fares[cabinKey].price;
      return state.sortPrice === "price_desc" ? priceB - priceA : priceA - priceB;
    });

    renderBannerAndChips();
    renderFlightsList(list, cabinKey);
  }

  function renderFlightsList(flights, cabinKey) {
    const countEl = document.getElementById("flights-count-label");
    const listEl = document.getElementById("flights-results-list");
    const cabinLabel = cabinKey === "business" ? "Hạng Thương Gia" : "Hạng Phổ Thông";

    countEl.textContent = `Tìm thấy ${flights.length} chuyến bay (${cabinLabel})`;

    if (flights.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <div style="font-size: 2rem;">✈</div>
          <h3>Không tìm thấy chuyến bay phù hợp</h3>
          <p>Không có chuyến bay nào khớp với tuyến đường hoặc bộ lọc hiện tại. Bạn hãy thử đặt lại bộ lọc để xem toàn bộ chuyến bay.</p>
          <button type="button" class="btn btn-primary" id="empty-reset-flights">Xem tất cả chuyến bay</button>
        </div>
      `;
      const emptyReset = document.getElementById("empty-reset-flights");
      if (emptyReset) emptyReset.addEventListener("click", resetAllFilters);
      return;
    }

    listEl.innerHTML = flights
      .map((f) => {
        const fare = f.fares[cabinKey];
        const detailUrl = `flight-detail.html?id=${encodeURIComponent(f.id)}&tripType=${encodeURIComponent(
          state.tripType === "all" ? f.tripTypes[0] : state.tripType
        )}&cabin=${encodeURIComponent(cabinKey)}`;

        return `
        <article class="card card-hover flight-card">
          <div class="flight-airline">
            <img src="${getAirlineLogo(f.airlineCode)}" alt="${f.airlineName}" />
            <strong>${f.airlineName}</strong>
            <span class="flight-number">${f.flightNumber} • ${f.aircraft}</span>
            <span class="badge">${UI.formatDateVN(f.departDate)}</span>
          </div>

          <div class="flight-route-info">
            <div class="flight-times-row">
              <div class="flight-point">
                <span class="flight-time">${f.departTime}</span>
                <span class="flight-code">${f.fromCity} (${f.fromCode})</span>
              </div>

              <div class="flight-duration-line">
                <span class="flight-duration-text">${f.durationText}</span>
                <div class="flight-line-bar"></div>
                <span class="flight-duration-text">${f.stopsInfo}</span>
              </div>

              <div class="flight-point" style="text-align: right;">
                <span class="flight-time">${f.arrivalTime}</span>
                <span class="flight-code">${f.toCity} (${f.toCode})</span>
              </div>
            </div>

            <div class="flight-meta-row">
              <span class="badge badge-primary">${cabinLabel}</span>
              ${f.services.map((s) => `<span class="badge">${s}</span>`).join("")}
            </div>
          </div>

          <div class="flight-price-col">
            <div>
              <div class="flight-price">${UI.formatVND(fare.price)}</div>
              <div class="flight-price-unit">/ khách (${cabinLabel})</div>
            </div>
            <a href="${detailUrl}" class="btn btn-primary" style="width: 100%;">
              Chọn chuyến bay
            </a>
          </div>
        </article>
      `;
      })
      .join("");
  }

  function resetAllFilters() {
    state.sortPrice = "price_asc";
    state.tripType = "all";
    state.stopTypes = [];
    state.airlines = [];
    state.timeSlots = [];
    state.cabinClass = "economy";
    state.from = "";
    state.to = "";
    state.departDate = "";
    state.returnDate = "";
    syncSidebarInputs();
    applyFiltersAndRender();
  }

  function bindEvents() {
    const sidebar = document.getElementById("flights-filter-sidebar");
    sidebar.addEventListener("change", (e) => {
      const target = e.target;
      if (target.name === "sortPrice") state.sortPrice = target.value;
      if (target.name === "tripType") state.tripType = target.value;
      if (target.name === "cabinClass") state.cabinClass = target.value;

      if (target.name === "stopType") {
        state.stopTypes = Array.from(document.querySelectorAll('input[name="stopType"]:checked')).map(
          (i) => i.value
        );
      }
      if (target.name === "airline") {
        state.airlines = Array.from(document.querySelectorAll('input[name="airline"]:checked')).map(
          (i) => i.value
        );
      }
      if (target.name === "timeSlot") {
        state.timeSlots = Array.from(document.querySelectorAll('input[name="timeSlot"]:checked')).map(
          (i) => i.value
        );
      }
      applyFiltersAndRender();
    });

    document.getElementById("reset-flight-filters").addEventListener("click", resetAllFilters);

    const toggleBtn = document.getElementById("toggle-flight-filter");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        sidebar.classList.toggle("mobile-open");
      });
    }
  }

  renderAirlineFilters();
  syncSidebarInputs();
  bindEvents();
  applyFiltersAndRender();
})();
