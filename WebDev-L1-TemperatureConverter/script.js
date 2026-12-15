const $ = (id) => document.getElementById(id);
const form = $("form");
const input = $("temperature");
const errorBox = $("error");

const ABSOLUTE_ZERO = { C: -273.15, F: -459.67, K: 0 };
const SYMBOL = { C: "°C", F: "°F", K: "K" };
const NUMBER_PATTERN = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i;
const frames = {};

const getUnit = () => form.elements.unit.value;
const getText = () => input.value.trim().replace("−", "-"); // accept the typographic minus

// Returns an error message, or "" when the input is valid
function validate(text, unit) {
  if (text === "") return "Enter a temperature to convert.";
  if (!NUMBER_PATTERN.test(text)) return "Numbers only, for example 25, -40 or 98.6.";
  const value = Number(text);
  if (value < ABSOLUTE_ZERO[unit]) {
    return `That’s below absolute zero. The lowest possible value is ${ABSOLUTE_ZERO[unit]} ${SYMBOL[unit]}.`;
  }
  if (Math.abs(value) > 1e12) return "That number is too large. Try a smaller one.";
  return "";
}

function showError(message) {
  errorBox.textContent = message;
  input.setAttribute("aria-invalid", message !== "");
}

// Count up or down to the final number
function animateNumber(id, target) {
  cancelAnimationFrame(frames[id]);
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / 800, 1);
    const current = target * (1 - Math.pow(1 - progress, 3));
    $(id).textContent = (Math.round(current * 100) / 100 + 0).toFixed(2);
    if (progress < 1) frames[id] = requestAnimationFrame(step);
  }
  frames[id] = requestAnimationFrame(step);
}

// Snow when freezing, rising embers when hot
function setWeather(type) {
  const sky = $("sky");
  sky.className = type;
  sky.innerHTML = "";
  if (!type) return;
  for (let i = 0; i < 40; i++) {
    const dot = document.createElement("span");
    const size = 3 + Math.random() * 5;
    dot.className = "particle";
    dot.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;
      animation-duration:${5 + Math.random() * 8}s;animation-delay:-${Math.random() * 12}s`;
    sky.appendChild(dot);
  }
}

function setTheme(celsius) {
  const clamp = (n) => Math.max(0, Math.min(1, n));
  document.documentElement.style.setProperty("--hue", 215 - clamp((celsius + 20) / 70) * 210);
  $("mercury").style.height = 5 + clamp((celsius + 100) / 250) * 95 + "%";
  $("mood").textContent =
    celsius <= 0 ? "Freezing" :
    celsius < 18 ? "Cool" :
    celsius < 28 ? "Comfortable" :
    celsius < 35 ? "Warm" : "Hot";
  setWeather(celsius <= 0 ? "cold" : celsius >= 35 ? "hot" : "");
}

// Clear old results so they never disagree with the input
function resetResults() {
  ["outC", "outF", "outK"].forEach((id) => {
    cancelAnimationFrame(frames[id]);
    $(id).textContent = "--";
  });
  document.querySelectorAll(".results div").forEach((box) => box.classList.remove("source"));
  document.documentElement.style.removeProperty("--hue");
  $("mercury").style.height = "";
  $("mood").textContent = "Ready";
  setWeather("");
}

// Real-time validation while typing or changing unit
function liveCheck() {
  resetResults();
  const text = getText();
  const stillTyping = ["", "-", "+", ".", "-."].includes(text);
  showError(stillTyping ? "" : validate(text, getUnit()));
}

input.addEventListener("input", liveCheck);
form.addEventListener("change", (e) => {
  if (e.target.name === "unit") liveCheck();
});

// Convert on button click or Enter
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const unit = getUnit();
  const message = validate(getText(), unit);
  resetResults();
  showError(message);
  if (message) return;

  const value = Number(getText());
  const celsius =
    unit === "C" ? value :
    unit === "F" ? (value - 32) * 5 / 9 :
    value - 273.15;

  animateNumber("outC", celsius);
  animateNumber("outF", celsius * 9 / 5 + 32);
  animateNumber("outK", celsius + 273.15);
  $("box" + unit).classList.add("source");
  setTheme(celsius);
});
