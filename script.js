const powerBtn = document.getElementById("powerBtn");
const brightSlider = document.getElementById("brightSlider");
const speedSlider = document.getElementById("speedSlider");
const brightVal = document.getElementById("brightVal");
const speedVal = document.getElementById("speedVal");
const statusDot = document.getElementById("statusDot");
const statusText = document.getElementById("statusText");
const statusMode = document.getElementById("statusMode");
const ringPct = document.getElementById("ringPct");
const arcFill = document.getElementById("arcFill");
const bulbGlass = document.getElementById("bulbGlass");
const shadeWarmPath = document.getElementById("shadeWarmPath");
const outerGlow = document.getElementById("outerGlow");
const roomGlow = document.getElementById("roomGlow");

let isOn = false;
let brightness = 0;
let speed = 25;
let flashTimer = null;

const ARC_TOTAL = 293;

function speedToMs(v) {
  return Math.round(2200 * Math.pow(70 / 2200, (v - 1) / 99));
}

function setLit(on) {
  const i = on ? brightness / 100 : 0;
  bulbGlass.setAttribute("fill", on ? "url(#bulbOn)" : "url(#bulbOff)");
  if (on) bulbGlass.setAttribute("filter", "url(#gf)");
  else bulbGlass.removeAttribute("filter");

  shadeWarmPath.setAttribute("opacity", on ? 0.85 * i : 0);
  outerGlow.style.opacity = on ? i * 0.85 : 0;

  roomGlow.style.background = on
    ? `radial-gradient(ellipse 70% 55% at 50% 50%, rgba(255,180,60,${i * 0.1}) 0%, transparent 100%)`
    : "none";
}

function startFlash() {
  clearInterval(flashTimer);
  if (!isOn || brightness === 0) return;
  let toggle = true;
  setLit(true);
  flashTimer = setInterval(() => {
    toggle = !toggle;
    setLit(toggle);
  }, speedToMs(speed));
}

function setBrightness(v) {
  brightness = v;
  brightSlider.value = v;
  arcFill.style.strokeDasharray = `${(v / 100) * ARC_TOTAL} 1000`;
  brightVal.textContent = v + "%";
  ringPct.textContent = v;

  if (isOn) {
    statusMode.textContent = v > 80 ? "MAX" : v > 50 ? "MID" : "LOW";
    startFlash();
  }
}

powerBtn.addEventListener("click", () => {
  isOn = !isOn;
  if (isOn) {
    powerBtn.classList.add("on");
    statusDot.classList.add("on");
    statusText.textContent = "ONLINE";
    ringPct.classList.add("on");
    startFlash();
  } else {
    powerBtn.classList.remove("on");
    statusDot.classList.remove("on");
    statusText.textContent = "OFFLINE";
    ringPct.classList.remove("on");
    clearInterval(flashTimer);
    setLit(false);
  }
});

brightSlider.addEventListener("input", (e) =>
  setBrightness(Number(e.target.value)),
);

speedSlider.addEventListener("input", (e) => {
  speed = Number(e.target.value);
  speedVal.textContent = speed > 70 ? "STROBE" : speed > 40 ? "FAST" : "SLOW";
  if (isOn) startFlash();
});

// Background Stars Logic
(function () {
  const c = document.getElementById("bgCanvas");
  const ctx = c.getContext("2d");
  let w,
    h,
    stars = [];
  const init = () => {
    w = c.width = window.innerWidth;
    h = c.height = window.innerHeight;
    stars = Array(200)
      .fill()
      .map(() => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.5,
      }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "white";
    stars.forEach((s) => {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  };
  window.addEventListener("resize", init);
  init();
  draw();
})();
