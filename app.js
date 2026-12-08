(() => {
  const plan = window.MEAL_PLAN;

  const MEALS = [
    { key: "breakfast", label: "Breakfast", icon: "🥣" },
    { key: "lunch", label: "Lunch", icon: "🥗" },
    { key: "snack", label: "Snack", icon: "🍎" },
    { key: "dinner", label: "Dinner", icon: "🍲" },
  ];

  // Ingredient marks (fourth item of an ingredient in data.js)
  const FLAGS = {
    cook: { icon: "🔥", label: "needs cooking" },
    toast: { icon: "🍞", label: "dry toast (pan or toaster)" },
  };

  const $ = (sel) => document.querySelector(sel);
  const fmt = (n) => n.toLocaleString("en-US");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  const avg = Math.round(plan.days.reduce((s, d) => s + d.total, 0) / plan.days.length / 10) * 10;
  const load = (k) => {
    try { return localStorage.getItem(k); } catch { return null; }
  };
  const save = (k, v) => {
    try { localStorage.setItem(k, v); } catch {}
  };

  const MEAL_KEYS = MEALS.map((m) => m.key);
  const savedMeal = load("meal-filter");
  const savedDay = parseInt(load("meal-day"), 10);
  const state = {
    day: savedDay >= 1 && savedDay <= 7 ? savedDay : 1, // reopen on the last day viewed
    view: "day",
    meal: MEAL_KEYS.includes(savedMeal) ? savedMeal : "all", // "all" or a meal key
  };
  const closed = new Set(); // meal keys the user collapsed
  let showIngCal = load("show-ing-cal") === "1";
  document.body.classList.toggle("show-ing-cal", showIngCal);

  // ---------- URL state ----------
  function readHash() {
    const p = new URLSearchParams(location.hash.slice(1));
    const d = parseInt(p.get("day"), 10);
    if (d >= 1 && d <= 7) state.day = d;
    if (p.get("view") === "week") state.view = "week";
    const m = p.get("meal");
    if (m === "all" || MEAL_KEYS.includes(m)) state.meal = m;
  }
  function writeHash() {
    const h =
      state.view === "week"
        ? "view=week"
        : `day=${state.day}${state.meal !== "all" ? `&meal=${state.meal}` : ""}`;
    history.replaceState(null, "", `#${h}`);
  }

  // ---------- Render ----------
  function stackBar(day) {
    return `<div class="stack">${MEALS.map(
      (m) => `<span style="flex:${day.meals[m.key].cal};background:var(--${m.key})"></span>`
    ).join("")}</div>`;
  }

  function renderChips() {
    $("#days").innerHTML = plan.days
      .map(
        (d) => `
      <button type="button" class="chip${d.day === state.day && state.view === "day" ? " is-active" : ""}"
        data-day="${d.day}" aria-label="Day ${d.day}" aria-pressed="${d.day === state.day}">
        <span class="d">Day</span>
        <span class="n">${d.day}</span>
      </button>`
      )
      .join("");
  }

  function renderFilter() {
    const opts = [{ key: "all", label: "All Day" }, ...MEALS];
    $("#meal-filter").innerHTML = opts
      .map(
        (o) => `<button type="button" class="seg${state.meal === o.key ? " is-active" : ""}" data-filter="${o.key}"
          aria-pressed="${state.meal === o.key}"${o.key !== "all" ? ` style="--c:var(--${o.key})"` : ""}>${o.label}</button>`
      )
      .join("");
  }

  function renderDay() {
    const day = plan.days[state.day - 1];
    const diff = day.total - avg;
    const diffTxt = diff === 0 ? "Right on the week average" : `${diff > 0 ? "+" : "−"}${fmt(Math.abs(diff))} vs. week avg`;
    const single = state.meal !== "all";
    const shown = single ? MEALS.filter((m) => m.key === state.meal) : MEALS;

    const meals = shown.map((m) => {
      const meal = day.meals[m.key];
      const open = single || !closed.has(m.key);
      const pct = Math.round((meal.cal / day.total) * 100);
      const countOf = (f) => meal.ingredients.filter((i) => i[3] === f).length;
      return `
      <article class="meal${open ? " is-open" : ""}" style="--c:var(--${m.key})">
        <button type="button" class="meal-head" data-meal="${m.key}" aria-expanded="${open}">
          <span class="meal-icon" aria-hidden="true">${m.icon}</span>
          <span class="meal-title">
            <span class="meal-kind">${m.label}</span>
            <div class="meal-name">${esc(meal.name)}</div>
          </span>
          <span class="meal-cal"><b>${fmt(meal.cal)}</b><span>CAL</span></span>
          <svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div class="meal-body"><div>
          <ul class="ing">
            ${meal.ingredients
              .map(
                ([name, qty, cal, flag]) =>
                  `<li${FLAGS[flag] ? ` class="is-${flag}"` : ""}><span class="nm">${esc(name)}${
                    FLAGS[flag]
                      ? `<span class="mark" title="${FLAGS[flag].label}" aria-label="${FLAGS[flag].label}">${FLAGS[flag].icon}</span>`
                      : ""
                  }</span><span class="q">${esc(qty)}</span><span class="ic">${cal != null ? `≈${fmt(cal)}` : ""}</span></li>`
              )
              .join("")}
          </ul>
          <div class="meal-meta">
            <span class="tag">${pct}% of day</span>
            <span class="tag">${meal.ingredients.length} ingredients</span>
            ${Object.entries(FLAGS)
              .map(([f, d]) => (countOf(f) ? `<span class="tag tag-${f}">${d.icon} ${countOf(f)}</span>` : ""))
              .join("")}
            ${meal.method ? `<span class="tag">${esc(meal.method)}</span>` : ""}
          </div>
        </div></div>
      </article>`;
    }).join("");

    $("#view-day").innerHTML = `
      <div class="summary">
        <div class="summary-head">
          <div class="total">~${fmt(day.total)}<small>cal</small></div>
          <div class="vs-avg">Day ${day.day}<br>${diffTxt}</div>
        </div>
        ${stackBar(day)}
        <div class="legend">
          ${MEALS.map(
            (m) => `<div${single && m.key !== state.meal ? ' class="is-dim"' : ""}><i style="background:var(--${m.key})"></i>${m.label}<b>${fmt(day.meals[m.key].cal)}</b></div>`
          ).join("")}
        </div>
        <p class="key">${Object.values(FLAGS)
          .map((d) => `<span><span class="mark" aria-hidden="true">${d.icon}</span> = ${d.label}</span>`)
          .join("")}</p>
        <label class="toggle"><input type="checkbox" id="ing-cal"${showIngCal ? " checked" : ""} /> Show ingredient calories</label>
      </div>
      ${meals}
      <p class="swipe-hint">Swipe left or right to change day</p>
      <div class="rules">
        <div class="tags">${plan.rules.map((r) => `<span class="tag">${esc(r)}</span>`).join("")}</div>
        <p>${esc(plan.methods)}</p>
        <p>Calories are estimates (±10–15%).</p>
      </div>`;
  }

  function renderWeek() {
    const max = Math.max(...plan.days.map((d) => d.total));
    const rows = plan.days
      .map(
        (d) => `
      <button type="button" class="day-row" data-goto="${d.day}">
        <div class="day-row-head">
          <h3>Day ${d.day}</h3>
          <b>~${fmt(d.total)}</b>
        </div>
        <div class="bar"><div style="width:${(d.total / max) * 100}%;height:100%">${stackBar(d)}</div></div>
        <ul>${MEALS.map(
          (m) => `<li><i style="background:var(--${m.key})"></i>${esc(d.meals[m.key].name)}</li>`
        ).join("")}</ul>
      </button>`
      )
      .join("");

    $("#view-week").innerHTML = `
      <div class="week-hero">
        <p class="eyebrow">Week average</p>
        <div class="total">~${fmt(avg)}<small>cal / day</small></div>
        <p>4 meals a day · Breakfast, Lunch, Snack, Dinner. Tap a day to open it.</p>
      </div>
      ${rows}
      <p class="disclaimer">${esc(plan.note)}<br><br>Estimates only — not medical advice.</p>`;
  }

  function render() {
    renderChips();
    renderFilter();
    $("#meal-filter").hidden = state.view !== "day";
    $("#view-day").hidden = state.view !== "day";
    $("#view-week").hidden = state.view !== "week";
    $("#page-title").textContent = state.view === "week" ? "This week" : `Day ${state.day}`;
    if (state.view === "day") renderDay();
    else renderWeek();
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("is-active", t.dataset.view === state.view));
    writeHash();
    save("meal-day", state.day);
  }

  function goDay(n, scroll = true) {
    state.day = ((n - 1 + 7) % 7) + 1;
    state.view = "day";
    render();
    if (scroll) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- Events ----------
  $("#days").addEventListener("click", (e) => {
    const b = e.target.closest("[data-day]");
    if (b) goDay(+b.dataset.day);
  });

  $("#meal-filter").addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b || b.dataset.filter === state.meal) return;
    state.meal = b.dataset.filter;
    save("meal-filter", state.meal);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.querySelector(".tabbar").addEventListener("click", (e) => {
    const t = e.target.closest("[data-view]");
    if (!t) return;
    state.view = t.dataset.view;
    render();
    window.scrollTo({ top: 0 });
  });

  $("#view-day").addEventListener("click", (e) => {
    const h = e.target.closest("[data-meal]");
    if (!h) return;
    const key = h.dataset.meal;
    const card = h.parentElement;
    const open = card.classList.toggle("is-open");
    h.setAttribute("aria-expanded", open);
    open ? closed.delete(key) : closed.add(key);
  });

  $("#view-day").addEventListener("change", (e) => {
    if (e.target.id !== "ing-cal") return;
    showIngCal = e.target.checked;
    document.body.classList.toggle("show-ing-cal", showIngCal);
    save("show-ing-cal", showIngCal ? "1" : "0");
  });

  $("#view-week").addEventListener("click", (e) => {
    const r = e.target.closest("[data-goto]");
    if (r) goDay(+r.dataset.goto);
  });

  // Swipe between days
  let sx = 0, sy = 0, tracking = false;
  const main = $("#main");
  main.addEventListener("touchstart", (e) => {
    if (state.view !== "day" || e.touches.length !== 1) return;
    sx = e.touches[0].clientX;
    sy = e.touches[0].clientY;
    tracking = true;
  }, { passive: true });
  main.addEventListener("touchend", (e) => {
    if (!tracking) return;
    tracking = false;
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) goDay(state.day + (dx < 0 ? 1 : -1), false);
  }, { passive: true });

  // Keyboard arrows on desktop
  document.addEventListener("keydown", (e) => {
    if (state.view !== "day") return;
    if (e.key === "ArrowRight") goDay(state.day + 1, false);
    if (e.key === "ArrowLeft") goDay(state.day - 1, false);
  });

  readHash();
  render();
})();
