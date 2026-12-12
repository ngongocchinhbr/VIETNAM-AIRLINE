(function () {
  const { AIRLINES, AIRPORTS, TOURS } = window.APP_DATA;
  const UI = window.VietjetUI;

  UI.initCommon("home");

  const fromSelect = document.getElementById("search-from");
  const toSelect = document.getElementById("search-to");
  const departInput = document.getElementById("search-depart-date");
  const returnInput = document.getElementById("search-return-date");
  const returnField = document.getElementById("return-date-field");
  const tripTypeInput = document.getElementById("search-trip-type");
  const swapBtn = document.getElementById("swap-route-btn");
  const searchForm = document.getElementById("home-search-form");
  const errorBox = document.getElementById("search-error-msg");

  function populateAirports() {
    const optionsHtml = AIRPORTS.map(
      (ap) => `<option value="${ap.code}">${ap.city} (${ap.code}) - ${ap.airport}</option>`
    ).join("");
    fromSelect.innerHTML = optionsHtml;
    toSelect.innerHTML = optionsHtml;
    fromSelect.value = "SGN";
    toSelect.value = "HAN";
  }

  function initDates() {
    departInput.value = "2026-12-20";
    returnInput.value = "2026-12-24";
  }

  function setTripType(type) {
    tripTypeInput.value = type;
    document.querySelectorAll(".trip-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tripType === type);
    });

    if (type === "oneway") {
      returnInput.disabled = true;
      returnField.style.opacity = "0.55";
    } else {
      returnInput.disabled = false;
      returnField.style.opacity = "1";
      if (!returnInput.value || returnInput.value < departInput.value) {
        returnInput.value = departInput.value;
      }
    }
  }

  document.querySelectorAll(".trip-tab").forEach((btn) => {
    btn.addEventListener("click", () => setTripType(btn.dataset.tripType));
  });

  swapBtn.addEventListener("click", () => {
    const tmp = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = tmp;
  });

  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    errorBox.classList.remove("visible");

    const tripType = tripTypeInput.value;
    const from = fromSelect.value;
    const to = toSelect.value;
    const departDate = departInput.value;
    const returnDate = returnInput.value;

    if (from === to) {
      errorBox.textContent = "Điểm xuất phát và điểm đến không được trùng nhau.";
      errorBox.classList.add("visible");
      return;
    }

    if (!departDate) {
      errorBox.textContent = "Vui lòng chọn ngày đi.";
      errorBox.classList.add("visible");
      return;
    }

    if (tripType === "roundtrip" && (!returnDate || returnDate < departDate)) {
      errorBox.textContent = "Ngày về phải bằng hoặc sau ngày đi.";
      errorBox.classList.add("visible");
      return;
    }

    const params = new URLSearchParams({
      tripType,
      from,
      to,
      departDate
    });
    if (tripType === "roundtrip" && returnDate) {
      params.set("returnDate", returnDate);
    }

    window.location.href = `flights.html?${params.toString()}`;
  });

  function renderFeaturedTours() {
    const grid = document.getElementById("featured-tours-grid");
    if (!grid) return;

    const featuredTours = TOURS.filter((t) => t.featured).slice(0, 8);
    grid.innerHTML = featuredTours
      .map(
        (tour) => `
      <a href="tours.html?highlight=${encodeURIComponent(tour.id)}" class="card card-hover tour-card">
        <div class="tour-thumb-wrap">
          <img src="${tour.thumbnail}" alt="${tour.title}" width="600" height="400" loading="lazy" />
          <span class="tour-duration-pill">${tour.durationLabel}</span>
        </div>
        <div class="tour-card-body">
          <div class="tour-operator">${tour.tourOperator}</div>
          <h3 class="tour-title">${tour.title}</h3>
          <div class="tour-card-footer">
            <span class="tour-price">${UI.formatVND(tour.price)}</span>
            <span class="badge badge-primary">Xem tour →</span>
          </div>
        </div>
      </a>
    `
      )
      .join("");
  }

  function renderAirlines() {
    const grid = document.getElementById("home-airlines-grid");
    if (!grid) return;

    grid.innerHTML = AIRLINES.map(
      (airline) => `
      <a href="flights.html?airline=${encodeURIComponent(airline.code)}" class="airline-logo-card" title="Xem chuyến bay của ${airline.name}">
        <img src="${airline.logo}" alt="Logo ${airline.name}" />
        <span>${airline.name}</span>
      </a>
    `
    ).join("");
  }

  populateAirports();
  initDates();
  setTripType("roundtrip");
  renderFeaturedTours();
  renderAirlines();
})();
