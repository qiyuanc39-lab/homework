function placeholderArt(num, a, b) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${a}"/>
        <stop offset="100%" stop-color="${b}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="1000" fill="url(#g)"/>
    <circle cx="400" cy="440" r="170" fill="rgba(255,255,255,0.18)"/>
    <text x="400" y="475" text-anchor="middle" fill="#ffffff" font-size="96" font-family="sans-serif" font-weight="900">#${num}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const IMAGES = [
  "https://drive.google.com/thumbnail?id=1j_mV8LV_Q1ux0wNjGV2VgMmZM8l07rGn&sz=w1200",
  "https://drive.google.com/thumbnail?id=1AoSssA58ne-XgxT9bVTjSQ8wviyZ91qH&sz=w1200",
  "https://drive.google.com/thumbnail?id=1oYDbGT62udqUa8fOPvux6bRHFVnYQtCH&sz=w1200",
  "https://drive.google.com/thumbnail?id=1NJWiEdTRMXsg4q9EXz_84kwgZlrm4c_T&sz=w1200",
  "https://drive.google.com/thumbnail?id=11HHEFDR26EPsprCTycSAfDuLaC4wI19v&sz=w1200",
  "https://drive.google.com/thumbnail?id=1n7xri52B71MpWfidW-hrb3T01D7VtlVj&sz=w1200",
  "https://drive.google.com/thumbnail?id=1W_NjHvMN2-L-Pm7MlUUR_KwVnVBugi3x&sz=w1200",
  "https://drive.google.com/thumbnail?id=1nummztAP-nspdF_3cajiB0PKhkZmeCnE&sz=w1200",
  "https://drive.google.com/thumbnail?id=1cbV0QFeDCjeWtG-HZN213bm7nqzmZxSD&sz=w1200"
];

const galleryGrid = document.getElementById("galleryGrid");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const closeBtn = document.getElementById("closeBtn");

galleryGrid.innerHTML = IMAGES.map((src, i) => `
  <article class="card">
    <img src="${src}" alt="作品 ${i + 1}" referrerpolicy="no-referrer" />
  </article>
`).join("");

galleryGrid.querySelectorAll("img").forEach((img, i) => {
  img.addEventListener(
    "error",
    () => {
      img.src = placeholderArt(i + 1, "#7b2cbf", "#00f0ff");
    },
    { once: true }
  );

  img.addEventListener("click", () => {
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lightbox.classList.add("open");
  });
});

closeBtn.addEventListener("click", () => lightbox.classList.remove("open"));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.classList.remove("open");
});

const bgStars = document.getElementById("bgStars");
const glyphs = ["✦", "★", "✧", "✶"];
for (let i = 0; i < 26; i++) {
  const s = document.createElement("span");
  s.className = "bg-star";
  s.textContent = glyphs[i % glyphs.length];
  s.style.left = Math.random() * 100 + "%";
  s.style.top = Math.random() * 100 + "%";
  s.style.fontSize = 12 + Math.random() * 18 + "px";
  s.style.animationDelay = Math.random() * 2 + "s";
  bgStars.appendChild(s);
}

let lastStar = 0;
window.addEventListener("pointermove", (e) => {
  const now = Date.now();
  if (now - lastStar < 45) return;
  lastStar = now;
  const star = document.createElement("span");
  star.className = "cursor-star";
  star.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
  star.style.left = e.clientX + (Math.random() * 24 - 12) + "px";
  star.style.top = e.clientY + (Math.random() * 24 - 12) + "px";
  document.body.appendChild(star);
  setTimeout(() => star.remove(), 750);
});
