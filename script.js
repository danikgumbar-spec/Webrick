const DOWNLOAD_URL = "https://github.com/danikgumbar-spec/Webrick/releases/download/v1.0.1/Weblock.zip";

const $ = (s) => document.querySelector(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

function confetti() {
  if (calm) return;
  const colors = ["#4C97FF", "#9966FF", "#FF6680", "#FFAB19", "#59C059"];
  for (let i = 0; i < 70; i++) {
    const c = document.createElement("i");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colors[i % colors.length];
    c.style.animationDelay = Math.random() * 0.4 + "s";
    document.body.append(c);
    setTimeout(() => c.remove(), 2600);
  }
}

document.querySelectorAll(".dl").forEach((a) => {
  a.href = DOWNLOAD_URL;
  a.addEventListener("click", confetti);
});

/* Mini builder: tapping a block adds it to the page */
const parts = {
  nav: '<div class="p-nav"><b>MySite</b><span>About &nbsp; Contact</span></div>',
  hero: '<div class="p-hero"><b>Corner Coffee</b><span>Freshly roasted every day</span></div>',
  cards: '<div class="p-cards"><span>☕ Espresso</span><span>🥐 Bakery</span><span>🎁 Gifts</span></div>',
  button: '<div class="p-btn"><span>Book a table</span></div>',
};
const page = $("#page");
const chips = document.querySelectorAll("[data-block]");
const hint = page.innerHTML;

chips.forEach((chip) => chip.addEventListener("click", () => {
  if (!page.querySelector(".part")) page.innerHTML = "";
  const el = document.createElement("div");
  el.className = "part";
  el.innerHTML = parts[chip.dataset.block];
  page.append(el);
  chip.disabled = true;
  const left = [...chips].filter((c) => !c.disabled).length;
  $("#status").textContent = left
    ? `Nice! Blocks left: ${left}`
    : "Site built. Now make your own in Webrick.";
  if (!left) confetti();
}));

$("#reset").addEventListener("click", () => {
  page.innerHTML = hint;
  chips.forEach((c) => (c.disabled = false));
  $("#status").textContent = "Tap a block";
});

/* Bottom bar appears after the first screen */
new IntersectionObserver(([e]) => $("#bar").classList.toggle("show", !e.isIntersecting))
  .observe($(".hero"));

/* Sections fade in while scrolling */
const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
}), { threshold: 0.15 });
document.querySelectorAll("h2, .stats div, .grid article, li, details").forEach((el) => {
  el.classList.add("reveal");
  seen.observe(el);
});
