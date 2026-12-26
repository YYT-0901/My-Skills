import "./interpolation.css";

const slide = document.getElementById("blend")!;
const middle = document.getElementById("middle-gray")!;
const probe = document.getElementById("probe")!;
const slider = document.querySelector<HTMLInputElement>("#position")!;
const marker = document.getElementById("marker")!;
const equation = document.getElementById("equation")!;
const captions = [
  "这两个方块的明暗，分别代表 A 和 B 的灰度值。",
  "把灰度值标在两个采样点上。它们正中间的灰度值是多少？",
  "中点到 A 和 B 的距离相等，两个灰度值各占一半。",
  "拖动青色标记，观察 mix() 如何根据位置 t 算出灰度值。"
];
let a = 0.2, b = 0.8;

// Use the displayed shades of the two neighbors, rounded to hundredths.
export function setShades(left: number, right: number) {
  a = Math.round(left * 100 / 255) / 100;
  b = Math.round(right * 100 / 255) / 100;
  slide.style.setProperty("--a", gray(a));
  slide.style.setProperty("--b", gray(b));
  slide.querySelector("#left-gray b")!.textContent = a.toFixed(2);
  slide.querySelector("#right-gray b")!.textContent = b.toFixed(2);
}

function gray(value: number) {
  const channel = Math.round(value * 255);
  return `rgb(${channel}, ${channel}, ${channel})`;
}

function update() {
  const t = slider.valueAsNumber / 100;
  const value = a * (1 - t) + b * t;
  const result = (Math.round(value * 10000) / 10000).toString();
  middle.style.background = gray(value);
  middle.style.color = value > 0.46 ? "#111416" : "#fff";
  middle.querySelector("b")!.textContent = result;
  marker.style.left = slider.value + "%";
  marker.querySelector("output")!.textContent = "t = " + t.toFixed(2);
  slider.setAttribute("aria-valuetext", `位置 ${slider.value}%，灰度值 ${result}`);
  equation.innerHTML = slide.dataset.step === "2"
    ? `(${a.toFixed(2)} + ${b.toFixed(2)}) ÷ 2 = <strong>${result}</strong>`
    : `${a.toFixed(2)} × (1 − ${t.toFixed(2)}) + ${b.toFixed(2)} × ${t.toFixed(2)} = <strong>${result}</strong>`;
}

slider.addEventListener("input", update);
slider.addEventListener("pointerup", () => slider.blur());
export function showBlend(step: number) {
  slide.dataset.step = String(step);
  middle.hidden = step !== 2;
  probe.hidden = step !== 3;
  equation.hidden = step < 2;
  slide.querySelector("figcaption span")!.textContent = captions[step];
  slider.value = "50";
  update();
}
