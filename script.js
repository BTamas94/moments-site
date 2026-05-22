// Moments — interactive check-in demo
// Mirrors the app's core loop: pick an activity + a mood, log the moment.
// The accent follows the mood's energy band (the same five bands the app uses
// to colour your week). Everything stays on this page.

(() => {
  // tiny line icons for activities (stroke = currentColor)
  const ic = (p) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;

  const activities = [
    { id: "working",   label: "Working",   icon: ic('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>') },
    { id: "walking",   label: "Walking",   icon: ic('<circle cx="13" cy="4" r="1.6"/><path d="m9 20 2-5-2-2 .5-4 3 2 2 3"/><path d="m13 13 2 3v4"/>') },
    { id: "reading",   label: "Reading",   icon: ic('<path d="M12 7v13"/><path d="M3 5.5A11 11 0 0 1 12 7a11 11 0 0 1 9-1.5V18a11 11 0 0 0-9 1.5A11 11 0 0 0 3 18Z"/>') },
    { id: "relaxing",  label: "Relaxing",  icon: ic('<path d="M3 12a9 9 0 0 0 18 0"/><path d="M3 12h18"/><path d="M12 3v3M7 5l1.5 2M17 5l-1.5 2"/>') },
    { id: "exercising",label: "Exercising",icon: ic('<path d="M6 7v10M18 7v10M6 12h12M3 9v6M21 9v6"/>') },
    { id: "socialising",label:"Socialising",icon: ic('<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 6a3 3 0 0 1 0 6M21 20a6 6 0 0 0-3.5-5.4"/>') },
  ];

  // mood → energy band. Spans all five bands the app defines.
  const moods = [
    { id: "focused", label: "Focused", band: "optimal"  },
    { id: "happy",   label: "Happy",   band: "positive" },
    { id: "content", label: "Content", band: "positive" },
    { id: "calm",    label: "Calm",    band: "neutral"  },
    { id: "tired",   label: "Tired",   band: "low"      },
    { id: "anxious", label: "Anxious", band: "lowest"   },
  ];

  const bandColor = {
    optimal:  "#2a5b57",
    positive: "#556a26",
    neutral:  "#8b6a1c",
    low:      "#b8503f",
    lowest:   "#9f1812",
  };
  const bandLabel = {
    optimal: "Optimal", positive: "Positive", neutral: "Neutral",
    low: "Low energy", lowest: "Lowest energy",
  };

  const demo = document.getElementById("checkinDemo");
  if (!demo) return;

  const actWrap  = document.getElementById("activityChips");
  const moodWrap = document.getElementById("moodChips");
  const logBtn   = document.getElementById("logBtn");
  const feedList = document.getElementById("feedList");
  const feedEmpty= document.getElementById("feedEmpty");
  const greetEl  = document.getElementById("demoGreeting");

  let activity = null;
  let mood = null;

  // time-aware greeting (matches the app's tone)
  const hour = new Date().getHours();
  const greeting =
    hour < 5  ? "Still up." :
    hour < 12 ? "Good morning." :
    hour < 18 ? "Good afternoon." :
    "Good evening.";
  greetEl.firstChild.textContent = greeting + " ";

  // build a chip
  function makeChip(item, kind) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.dataset.id = item.id;
    btn.setAttribute("aria-pressed", "false");
    if (kind === "activity") {
      btn.innerHTML = `${item.icon}<span>${item.label}</span>`;
    } else {
      btn.innerHTML =
        `<span class="e-dot e-${item.band}"></span><span>${item.label}</span>`;
    }
    btn.addEventListener("click", () => {
      const wrap = kind === "activity" ? actWrap : moodWrap;
      const already = btn.getAttribute("aria-pressed") === "true";
      wrap.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", already ? "false" : "true");
      if (kind === "activity") activity = already ? null : item;
      else                     mood     = already ? null : item;
      refreshButton();
    });
    return btn;
  }

  activities.forEach((a) => actWrap.appendChild(makeChip(a, "activity")));
  moods.forEach((m) => moodWrap.appendChild(makeChip(m, "mood")));

  function refreshButton() {
    logBtn.classList.remove("saved");
    if (mood) {
      logBtn.style.background = bandColor[mood.band];
      logBtn.disabled = false;
      logBtn.textContent = "Log moment";
    } else {
      logBtn.style.background = "";
      logBtn.disabled = true;
      logBtn.textContent = "Pick a mood to log";
    }
  }

  function timeLabel() {
    return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }

  function logMoment() {
    if (!mood) return;
    const act = activity ? activity.label : "A moment";

    // confirmation flash
    logBtn.classList.add("saved");
    logBtn.textContent = "Moment saved ✓";
    if (navigator.vibrate) navigator.vibrate(8);

    // remove empty state
    if (feedEmpty && feedEmpty.parentNode) feedEmpty.remove();

    const item = document.createElement("div");
    item.className = "feed-item";
    item.innerHTML =
      `<span class="e-dot e-${mood.band}"></span>` +
      `<div><div class="feed-item__time">${timeLabel()} · ${bandLabel[mood.band]}</div>` +
      `<div class="feed-item__body">I am <b>${act.toLowerCase()}</b> · I feel <b>${mood.label.toLowerCase()}</b></div></div>`;
    feedList.prepend(item);

    // keep the session list tidy
    const items = feedList.querySelectorAll(".feed-item");
    if (items.length > 5) items[items.length - 1].remove();

    // reset pickers, like the app does after a save
    setTimeout(() => {
      actWrap.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", "false"));
      moodWrap.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", "false"));
      activity = null; mood = null;
      refreshButton();
    }, 850);
  }

  logBtn.addEventListener("click", logMoment);
})();
