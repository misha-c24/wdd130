const MONTHS_RANGE = [
  { year: 2026, month: 10, label: "November 2026" },
  { year: 2026, month: 11, label: "December 2026" },
  { year: 2027, month: 0, label: "January 2027" }
];

const WEEKDAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

let currentMonthIndex = 0;
let activeEventId = null;

document.addEventListener("DOMContentLoaded", () => {
  setupMonthNavigation();
  setupScheduleModal();
  renderCalendar();
});

function setupMonthNavigation() {
  const prevBtn = document.getElementById("prev-month-btn");
  const nextBtn = document.getElementById("next-month-btn");

  prevBtn.addEventListener("click", () => {
    if (currentMonthIndex > 0) {
      currentMonthIndex -= 1;
      renderCalendar();
    }
  });

  nextBtn.addEventListener("click", () => {
    if (currentMonthIndex < MONTHS_RANGE.length - 1) {
      currentMonthIndex += 1;
      renderCalendar();
    }
  });
}

function renderCalendar() {
  const monthObj = MONTHS_RANGE[currentMonthIndex];
  const titleEl = document.getElementById("calendar-month-title");
  const gridEl = document.getElementById("calendar-grid");
  const prevBtn = document.getElementById("prev-month-btn");
  const nextBtn = document.getElementById("next-month-btn");

  titleEl.textContent = monthObj.label;
  prevBtn.disabled = currentMonthIndex === 0;
  nextBtn.disabled = currentMonthIndex === MONTHS_RANGE.length - 1;

  const firstDayOfMonth = new Date(monthObj.year, monthObj.month, 1);
  const startDayOfWeek = firstDayOfMonth.getDay();
  const daysInMonth = new Date(monthObj.year, monthObj.month + 1, 0).getDate();
  const daysInPrevMonth = new Date(monthObj.year, monthObj.month, 0).getDate();

  const totalCells = Math.ceil((startDayOfWeek + daysInMonth) / 7) * 7;
  const cellsHtml = [];

  for (let i = 0; i < totalCells; i += 1) {
    let cellYear = monthObj.year;
    let cellMonth = monthObj.month;
    let dayNum;
    let isOtherMonth = false;

    if (i < startDayOfWeek) {
      dayNum = daysInPrevMonth - startDayOfWeek + i + 1;
      cellMonth -= 1;
      if (cellMonth < 0) {
        cellMonth = 11;
        cellYear -= 1;
      }
      isOtherMonth = true;
    } else if (i >= startDayOfWeek + daysInMonth) {
      dayNum = i - (startDayOfWeek + daysInMonth) + 1;
      cellMonth += 1;
      if (cellMonth > 11) {
        cellMonth = 0;
        cellYear += 1;
      }
      isOtherMonth = true;
    } else {
      dayNum = i - startDayOfWeek + 1;
    }

    const dayOfWeek = i % 7;
    const isSunday = dayOfWeek === 0;
    const dateStr = formatDateKey(cellYear, cellMonth, dayNum);
    const dayEvents = MONTHLY_EVENTS.filter((ev) => ev.date === dateStr);

    const eventsHtml = dayEvents
      .map(
        (ev) => `
          <button type="button" class="sched-event-card" data-event-id="${escapeHtml(ev.id)}">
            <span class="sched-event-title">${escapeHtml(ev.title)}</span>
            <span class="sched-event-meta">${escapeHtml(ev.time)}</span>
            <span class="sched-event-meta">RSVPs: ${Number(ev.rsvps)}</span>
          </button>
        `
      )
      .join("");

    const cellClasses = ["day-cell"];
    if (isOtherMonth) cellClasses.push("other-month");
    if (isSunday) cellClasses.push("sunday-cell");

    cellsHtml.push(`
      <div class="${cellClasses.join(" ")}">
        <div class="day-number">
          <span class="day-mobile-label">${WEEKDAY_NAMES[dayOfWeek]}</span>
          <span>${dayNum}</span>
        </div>
        ${eventsHtml}
      </div>
    `);
  }

  gridEl.innerHTML = cellsHtml.join("");
}

function setupScheduleModal() {
  const modal = document.getElementById("schedule-modal");
  const closeBtn = document.getElementById("sched-modal-close");
  const rsvpBtn = document.getElementById("modal-rsvp-btn");

  const titleEl = document.getElementById("sched-modal-title");
  const timeEl = document.getElementById("sched-modal-time");
  const locationEl = document.getElementById("sched-modal-location");
  const rsvpsEl = document.getElementById("sched-modal-rsvps");
  const mtgWrapEl = document.getElementById("sched-modal-mtg-wrap");
  const mtgInfoEl = document.getElementById("sched-modal-mtg-info");

  document.addEventListener("click", (e) => {
    const card = e.target.closest(".sched-event-card");
    if (!card) return;

    const eventObj = MONTHLY_EVENTS.find((ev) => ev.id === card.dataset.eventId);
    if (!eventObj) return;

    activeEventId = eventObj.id;
    titleEl.textContent = eventObj.title;
    timeEl.textContent = eventObj.time;
    locationEl.textContent = eventObj.location;
    rsvpsEl.textContent = String(eventObj.rsvps);

    if (eventObj.isMtg) {
      mtgWrapEl.hidden = false;
      mtgInfoEl.textContent = eventObj.bringInfo || "Check with hosts for deck/item details.";
    } else {
      mtgWrapEl.hidden = true;
      mtgInfoEl.textContent = "";
    }

    modal.hidden = false;
  });

  rsvpBtn.addEventListener("click", () => {
    if (!activeEventId) return;
    const eventObj = MONTHLY_EVENTS.find((ev) => ev.id === activeEventId);
    if (!eventObj) return;

    eventObj.rsvps += 1;
    rsvpsEl.textContent = String(eventObj.rsvps);
    renderCalendar();
  });

  function closeModal() {
    modal.hidden = true;
    activeEventId = null;
  }

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

function formatDateKey(year, monthIndex, day) {
  const mm = String(monthIndex + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}