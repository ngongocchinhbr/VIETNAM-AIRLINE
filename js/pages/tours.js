(function () {
  const { AIRLINES, TOURS } = window.APP_DATA;
  const UI = window.VietjetUI;

  UI.initCommon("tours");

  const params = UI.getQueryParams();
  const highlightId = params.get("highlight") || "";

  const state = {
    sortPrice: "price_asc",
    airlines: [],
    timeSlots: []
  };

  function getAirlineLogo(code) {
    const al = AIRLINES.find((a) => a.code === code);
    return al ? al.logo : "./airlogo_Vietjet-Air.svg";
  }

  function renderAirlineFilters() {
    const container = document.getElementById("tour-filter-airlines");
    if (!container) return;

    container.innerHTML = AIRLINES.map(
      (al) => `
      <label class="filter-option">
        <input type="checkbox" name="tourAirline" value="${al.code}" />
        <span>${al.name}</span>
      </label>
    `
    ).join("");
  }

  function applyFiltersAndRender() {
    let list = TOURS.slice();

    if (state.airlines.length > 0) {
      list = list.filter((t) => state.airlines.includes(t.airlineCode));
    }
    if (state.timeSlots.length > 0) {
      list = list.filter((t) => state.timeSlots.includes(UI.getTimeSlot(t.departTime)));
    }

    list.sort((a, b) =>
      state.sortPrice === "price_desc" ? b.price - a.price : a.price - b.price
    );

    renderToursList(list);
  }

  function renderToursList(tours) {
    const countEl = document.getElementById("tours-count-label");
    const listEl = document.getElementById("tours-results-list");

    countEl.textContent = `Hiển thị ${tours.length} tour du lịch trọn gói`;

    if (tours.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <div style="font-size: 2rem;">🏝</div>
          <h3>Không có tour phù hợp</h3>
          <p>Thử bỏ chọn bớt điều kiện hãng bay hoặc giờ cất cánh để xem thêm tour.</p>
          <button type="button" class="btn btn-primary" id="empty-reset-tours">Xem tất cả tour</button>
        </div>
      `;
      const emptyBtn = document.getElementById("empty-reset-tours");
      if (emptyBtn) emptyBtn.addEventListener("click", resetFilters);
      return;
    }

    listEl.innerHTML = tours
      .map((t) => {
        const isHighlighted = highlightId && t.id === highlightId;
        return `
        <article class="card card-hover tour-list-card" id="tour-card-${t.id}" style="${
          isHighlighted ? "border: 2px solid var(--color-primary); box-shadow: var(--shadow-lg);" : ""
        }">
          <img src="${t.thumbnail}" alt="${t.title}" class="tour-list-thumb" width="600" height="400" loading="lazy" />

          <div class="tour-list-body">
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              <span class="badge badge-primary">${t.durationLabel}</span>
              <span class="badge">${t.tourOperator}</span>
              ${isHighlighted ? '<span class="badge badge-accent">★ Tour bạn vừa chọn</span>' : ""}
            </div>

            <h2 style="margin: 2px 0; font-size: 1.15rem; font-weight: 800;">
              <a href="tour-detail.html?id=${encodeURIComponent(t.id)}">${t.title}</a>
            </h2>

            <div class="tour-list-airline">
              <img src="${getAirlineLogo(t.airlineCode)}" alt="${t.airlineName}" />
              <span>Hãng bay: <strong>${t.airlineName}</strong> (${t.aircraft})</span>
            </div>

            <div class="tour-list-meta">
              <span>📅 Ngày cất cánh: <strong>${UI.formatDateVN(t.departDate)}</strong> (${t.departTime})</span>
              <span>⏱ Thời gian bay: <strong>${t.flightDuration}</strong></span>
              <span>✈ ${t.fromCode} → ${t.toCode}</span>
            </div>

            <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 4px;">
              ${t.services.map((s) => `<span class="badge">${s}</span>`).join("")}
            </div>
          </div>

          <div class="tour-list-price-col">
            <div>
              <div class="flight-price">${UI.formatVND(t.price)}</div>
              <div class="flight-price-unit">/ khách trọn gói</div>
            </div>
            <a href="tour-detail.html?id=${encodeURIComponent(t.id)}" class="btn btn-primary" style="width: 100%;">
              Chọn tour
            </a>
          </div>
        </article>
      `;
      })
      .join("");
  }

  function resetFilters() {
    state.sortPrice = "price_asc";
    state.airlines = [];
    state.timeSlots = [];

    const defaultSort = document.querySelector('input[name="sortTourPrice"][value="price_asc"]');
    if (defaultSort) defaultSort.checked = true;

    document.querySelectorAll('input[name="tourAirline"], input[name="tourTimeSlot"]').forEach((el) => {
      el.checked = false;
    });
    applyFiltersAndRender();
  }

  function bindEvents() {
    const sidebar = document.getElementById("tours-filter-sidebar");
    sidebar.addEventListener("change", (e) => {
      const target = e.target;
      if (target.name === "sortTourPrice") state.sortPrice = target.value;
      if (target.name === "tourAirline") {
        state.airlines = Array.from(document.querySelectorAll('input[name="tourAirline"]:checked')).map(
          (i) => i.value
        );
      }
      if (target.name === "tourTimeSlot") {
        state.timeSlots = Array.from(document.querySelectorAll('input[name="tourTimeSlot"]:checked')).map(
          (i) => i.value
        );
      }
      applyFiltersAndRender();
    });

    document.getElementById("reset-tour-filters").addEventListener("click", resetFilters);

    const toggleBtn = document.getElementById("toggle-tour-filter");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        sidebar.classList.toggle("mobile-open");
      });
    }
  }

  renderAirlineFilters();
  bindEvents();
  applyFiltersAndRender();

  if (highlightId) {
    const targetCard = document.getElementById(`tour-card-${highlightId}`);
    if (targetCard) {
      setTimeout(() => targetCard.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
    }
  }
})();
