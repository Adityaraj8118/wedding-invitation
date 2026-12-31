"use strict";
{
  const $ = (selector) => document.querySelector(selector);
  const esc = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const parts = (iso) => {
    const day = new Date(`${iso}T00:00:00Z`);
    const get = (options) => day.toLocaleDateString("en-GB", { timeZone: "UTC", ...options });
    return { d: day.getUTCDate(), weekday: get({ weekday: "long" }), month: get({ month: "long", year: "numeric" }) };
  };

  /* ---------- Names and guest greeting (add ?to=Rahul to the link) ---------- */
  document.querySelectorAll("[data-bride]").forEach((el) => { el.textContent = INVITE.bride; });
  document.querySelectorAll("[data-groom]").forEach((el) => { el.textContent = INVITE.groom; });
  const guest = (new URLSearchParams(location.search).get("to") || "").trim().slice(0, 40);
  $(".to").textContent = guest ? `For ${guest}` : `${INVITE.bride} weds ${INVITE.groom}`;
  if (guest) $(".invited").textContent = `${guest}, you are invited to the wedding of`;

  /* ---------- Events ---------- */
  const clock = (hhmm) => {
    const [h, m] = hhmm.split(":");
    return `${h % 12 || 12}:${m} ${h < 12 ? "AM" : "PM"}`;
  };
  // Timed events get a 3-hour calendar slot; events without a time become all-day.
  const calendarLink = (e) => {
    const from = Date.parse(`${e.date}T${e.start || "00:00"}:00Z`);
    const stamp = (ms) => new Date(ms).toISOString().replace(/[-:]|\.000Z/g, "").slice(0, e.start ? 15 : 8);
    const query = new URLSearchParams({
      action: "TEMPLATE",
      text: `${e.title}: ${INVITE.bride} weds ${INVITE.groom}`,
      dates: `${stamp(from)}/${stamp(from + (e.start ? 3 : 24) * 36e5)}`,
      ctz: "Asia/Kolkata",
      location: [e.venue, e.address].filter(Boolean).join(", ")
    });
    return `https://calendar.google.com/calendar/render?${query}`;
  };

  $("#mandala").innerHTML = [[8, 18, 9], [12, 44, 11], [16, 74, 12]].map(([n, r, w]) =>
    Array.from({ length: n }, (_, i) =>
      `<path transform="rotate(${(360 / n) * i})" d="M0 ${-r + 16}C${w} ${-r + 6} ${w} ${-r - 8} 0 ${-r - 20}C${-w} ${-r - 8} ${-w} ${-r + 6} 0 ${-r + 16}Z"/>`
    ).join("")).join("") + '<circle r="7" fill="currentColor"/><circle r="33"/><circle r="62"/>';

  $("#events").innerHTML = INVITE.events.map((e) => {
    const date = parts(e.date);
    return `<section class="event" id="${esc(e.id)}"><div class="wrap"><div class="body">
      <svg class="motif" aria-hidden="true"><use href="#motif-${esc(e.id)}"/></svg>
      <p class="date"><b>${date.d}</b><span>${date.weekday}<br>${date.month}${e.start ? `<br><strong>${clock(e.start)}</strong>` : ""}</span></p>
      <h2>${esc(e.title)}</h2>
      <p class="note">${esc(e.note)}</p>
      <p class="place">${e.venue ? `<b>${esc(e.venue)}</b>${esc(e.address)}` : "Venue to be announced"}</p>
      <div class="acts">
        ${e.map ? `<a class="btn" href="${esc(e.map)}" target="_blank" rel="noopener">Open in Maps</a>` : ""}
        <a class="btn line" href="${esc(calendarLink(e))}" target="_blank" rel="noopener">Add to calendar</a>
      </div></div></div></section>`;
  }).join("");

  $("#glance").innerHTML = INVITE.events.map((e) => {
    const date = parts(e.date);
    return `<li><b>${date.d} ${date.month.slice(0, 3)}</b><span>${esc(e.title)}</span><span>${e.start ? clock(e.start) : ""}</span></li>`;
  }).join("");

  /* ---------- Countdown to the wedding, India time ---------- */
  const wedding = INVITE.events.find((e) => e.id === "wedding");
  const target = Date.parse(`${wedding.date}T${wedding.start || "00:00"}:00+05:30`);
  const count = $("#count");
  const tick = () => {
    const left = target - Date.now();
    if (left <= 0) {
      count.innerHTML = `<p>${left > -5 * 36e5 ? "Today is the day" : "Happily married"}</p>`;
      return;
    }
    const s = Math.floor(left / 1000);
    const units = [[Math.floor(s / 86400), "days"], [Math.floor(s / 3600) % 24, "hours"], [Math.floor(s / 60) % 60, "minutes"], [s % 60, "seconds"]];
    count.innerHTML = units.map(([n, label]) => `<div><b>${n}</b><span>${label}</span></div>`).join("");
    setTimeout(tick, 1000 - (Date.now() % 1000));
  };
  tick();

  /* ---------- Marigold garland across the top ---------- */
  const drawToran = () => {
    const svg = $("#toran");
    const w = svg.clientWidth;
    const swags = w < 800 ? 3 : 7;
    const span = w / swags;
    const size = w < 800 ? 19 : 24;
    const flower = (x, y, k = size) => `<use href="#genda" x="${(x - k / 2).toFixed(1)}" y="${(y - k / 2).toFixed(1)}" width="${k}" height="${k}"/>`;
    const leaf = (x, y) => `<path d="M${x} ${y}q9 14 0 34q-9-20 0-34Z" fill="#4f8a3c"/>`;
    let out = "";
    for (let i = 0; i < swags; i++) {
      const steps = Math.round(span / (size * 0.72));
      for (let j = 0; j <= steps; j++) {
        const t = j / steps;
        out += flower((i + t) * span, 4 + 4 * (span * 0.27) * t * (1 - t));
      }
    }
    for (let i = 0; i <= swags; i++) {
      const edge = Math.min(i, swags - i);
      const beads = w < 800 ? (edge ? 2 : 5) : Math.max(2, 7 - edge * 2);
      const x = Math.min(Math.max(i * span, size / 2), w - size / 2);
      for (let j = 0; j < beads; j++) out += flower(x, 10 + j * size * 0.86);
      out += leaf(x, 10 + (beads - 0.5) * size * 0.86);
    }
    svg.innerHTML = out;
  };

  /* ---------- Two threads: one per person, tied at the wedding ---------- */
  const story = $("#story");
  const threads = $("#threads");
  let height = 0;
  const drawThreads = () => {
    const box = story.getBoundingClientRect();
    const at = (el) => el.getBoundingClientRect();
    const caps = [...document.querySelectorAll(".pair figcaption")].map(at);
    const dates = [...document.querySelectorAll(".date b")].map(at);
    const wrap = at($(".wrap"));
    const wide = innerWidth >= 800;
    const cx = wrap.left - box.left + (wide ? 85 : 42);
    const gap = wide ? 24 : 13;
    const knots = dates.map((r) => r.top - box.top + r.height / 2);
    const startY = caps[0].bottom - box.top + 14;
    const pairEnd = at($(".pair")).bottom - box.top;
    const last = knots.length - 1;

    const path = (from, side) => {
      let d = `M${from} ${startY}C${from} ${startY + 70} ${cx + side * gap} ${pairEnd - 60} ${cx + side * gap} ${pairEnd + 10}`;
      knots.forEach((y, i) => {
        const x = cx + side * gap;
        d += `V${y - 58}`;
        if (i === last) d += `C${x} ${y - 26} ${cx} ${y - 34} ${cx} ${y}`;
        else { d += `C${x} ${y - 14} ${2 * cx - x} ${y + 14} ${2 * cx - x} ${y + 58}`; side = -side; }
      });
      return d;
    };
    const a = path(caps[0].left + caps[0].width / 2 - box.left, -1);
    const b = path(caps[1].left + caps[1].width / 2 - box.left, 1);
    const end = knots[last];
    height = box.height;
    const stroke = 'fill="none" stroke-width="4" stroke-linecap="round"';
    const casing = `<g fill="none" stroke="#3d0615" stroke-width="8"><path d="${a}"/><path d="${b}"/><path d="M${cx} ${end}V${height}"/></g>`;
    const lines = `${casing}<path d="${a}" ${stroke} stroke="#f2b84b"/><path d="${b}" ${stroke} stroke="#fff4e3"/>
      <path d="M${cx} ${end}V${height}" ${stroke} stroke="#f2b84b" stroke-width="6"/>
      <path d="M${cx} ${end + 26}V${height}" ${stroke} stroke="#fff4e3" stroke-dasharray="7 13"/>`;
    const nodes = knots.slice(0, last).map((y, i) =>
      `<circle cx="${cx}" cy="${y}" r="14" fill="#3d0615"/><circle cx="${cx}" cy="${y}" r="10" fill="${getComputedStyle(document.querySelectorAll(".event")[i]).backgroundColor}" stroke="#f2b84b" stroke-width="4"/>`).join("");
    const k = wide ? 1.5 : 1;
    const knot = `<g transform="translate(${cx} ${end}) scale(${k})" stroke-linecap="round" stroke-width="5">
      <path d="M0 0C-12-24-34-20-32-3S-12 14 0 0" fill="#7a0c1f" stroke="#f2b84b"/><path d="M0 0C12-24 34-20 32-3S12 14 0 0" fill="#7a0c1f" stroke="#fff4e3"/>
      <path d="M0 0Q-8 20-20 34" fill="none" stroke="#f2b84b"/><path d="M0 0Q8 20 20 34" fill="none" stroke="#fff4e3"/>
      <rect x="-8" y="-9" width="16" height="18" rx="5" fill="#f2b84b" stroke="none"/></g>`;
    threads.innerHTML = `<clipPath id="reveal"><rect width="100%" height="0"/></clipPath>
      <g opacity=".22">${lines}</g><g clip-path="url(#reveal)">${lines}${nodes}${knot}</g>`;
    reveal();
  };
  const reveal = () => {
    const rect = threads.querySelector("#reveal rect");
    if (!rect) return;
    const seen = innerHeight * 0.72 - story.getBoundingClientRect().top;
    rect.setAttribute("height", calm ? height : Math.max(0, Math.min(height, seen)));
  };

  let queued = false;
  addEventListener("scroll", () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; reveal(); });
  }, { passive: true });
  const layout = new ResizeObserver(() => { drawToran(); drawThreads(); });
  layout.observe(story);
  document.fonts?.ready.then(drawThreads);

  /* ---------- Music and RSVP appear only when set in config.js ---------- */
  let audio = null;
  const music = $("#music");
  const setMusic = (on) => {
    music.textContent = on ? "Pause music" : "Play music";
    music.setAttribute("aria-pressed", String(on));
  };
  const play = () => audio.play().then(() => setMusic(true)).catch(() => setMusic(false));
  if (INVITE.music) {
    audio = new Audio(INVITE.music);
    audio.loop = true;
    music.hidden = false;
    music.addEventListener("click", () => {
      if (audio.paused) play(); else { audio.pause(); setMusic(false); }
    });
  }
  if (INVITE.rsvpWhatsApp) {
    const hello = `Hi ${INVITE.rsvpName}! ${guest ? `This is ${guest}. ` : ""}I will be there for the wedding.`;
    $("#rsvp a").href = `https://wa.me/${INVITE.rsvpWhatsApp}?text=${encodeURIComponent(hello)}`;
    $("#rsvp p").textContent = `Contact: ${INVITE.bride}, ${INVITE.rsvpDisplay}`;
    $("#rsvp").hidden = false;
  }

  /* ---------- Visit counter: one count per visit, a refresh is not counted ---------- */
  if (INVITE.counter && location.hostname.endsWith(".github.io")) {
    let seen = false;
    try {
      seen = sessionStorage.getItem("counted") === "yes";
      sessionStorage.setItem("counted", "yes");
    } catch { /* storage blocked: count the visit */ }
    fetch(`https://abacus.jasoncameron.dev/${seen ? "get" : "hit"}/${INVITE.counter}`)
      .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
      .then(({ value }) => {
        if (!Number.isFinite(value)) return;
        $("#views").textContent = `Opened ${value.toLocaleString("en-IN")} ${value === 1 ? "time" : "times"}`;
        $("#views").hidden = false;
      })
      .catch(() => {}); // counter unavailable: the line stays hidden
  }

  /* ---------- Terms and conditions ---------- */
  const terms = $("#terms");
  $("#terms-open").addEventListener("click", () => terms.showModal());
  $("#terms-close").addEventListener("click", () => terms.close());
  terms.addEventListener("click", (event) => { if (event.target === terms) terms.close(); });

  /* ---------- Opening doors ---------- */
  const doors = $("#doors");
  const page = $("#page");
  doors.hidden = false;
  page.inert = true;
  document.body.classList.add("closed");
  $("#open").addEventListener("click", () => {
    doors.classList.add("open");
    document.body.classList.remove("closed");
    page.inert = false;
    if (audio) play();
    setTimeout(() => doors.remove(), calm ? 0 : 1300);
  }, { once: true });

  console.log("%cAnisha + Ritik", "font:28px serif;color:#a3132b", "\ngit checkout life && git merge anisha ritik\nNo conflicts. See you on 15 February 2027.");
}
