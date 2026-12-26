import "./bilinear.css";

const slide = document.getElementById("bilinear")!;
const canvas = slide.querySelector("canvas")!;
const ctx = canvas.getContext("2d")!;
const corners = slide.querySelectorAll<HTMLElement>(".corner");
const [xInput, yInput] = Array.from(slide.querySelectorAll("input"));
const readings = slide.querySelectorAll<HTMLElement>(".reading");
const stages = [
  ["从两个采样点开始", "沿着 A 到 B 的连线插值，就得到了一条灰度渐变。"],
  ["四个采样点围成一个网格单元", "在 A 和 B 上方加上 C 和 D。怎样用这四个灰度值，算出单元内任意一点的灰度值？"],
  ["先横向插值", "在上下两排取相同的横向位置 x，分别算出两个灰度值。"],
  ["再纵向插值", "从下往上，按位置 y 在这两个灰度值之间插值，得到目标点的灰度值。"],
  ["双线性插值", "单元内的每个片元都要做这三次插值。拖动绿点，看看不同位置的灰度值。"]
];
let step = 0;
let a: number, b: number, c: number, d: number;

export function setCorners(...pixels: number[]) {
  [a, b, c, d] = pixels.map(byte => Math.round(byte * 100 / 255) / 100);
  [a, b, c, d].forEach((value, i) => {
    corners[i].textContent = "ABCD"[i] + "  " + value.toFixed(2);
  });
}

const mix = (left: number, right: number, t: number) => left + (right - left) * t;
function gray(value: number) {
  const n = Math.round(value * 255);
  return `rgb(${n},${n},${n})`;
}
const size = canvas.width;
const inset = 60;
const side = size - 2 * inset;
const end = size - inset;
let field: ImageData | undefined;
function row(y: number, height: number, left: number, right: number) {
  const gradient = ctx.createLinearGradient(inset, 0, end, 0);
  gradient.addColorStop(0, gray(left));
  gradient.addColorStop(1, gray(right));
  ctx.fillStyle = gradient;
  ctx.fillRect(inset, y, side, height);
}
function point(x: number, y: number, value: number, color: string, radius = 15) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fillStyle = gray(value);
  ctx.fill();
  ctx.lineWidth = 11;
  ctx.strokeStyle = "#111416";
  ctx.stroke();
  ctx.lineWidth = 7;
  ctx.strokeStyle = color;
  ctx.stroke();
}

function draw() {
  const x = xInput.valueAsNumber / 100;
  const y = yInput.valueAsNumber / 100;
  const top = mix(c, d, x), bottom = mix(a, b, x);
  const value = mix(bottom, top, y);
  xInput.nextElementSibling!.textContent = x.toFixed(2);
  yInput.nextElementSibling!.textContent = y.toFixed(2);
  [top, bottom, value].forEach((v, i) => {
    readings[i].querySelector("i")!.style.background = gray(v);
    readings[i].querySelector("output")!.textContent = String(Number(v.toFixed(6)));
  });

  ctx.clearRect(0, 0, size, size);
  const px = inset + x * side, py = end - y * side;
  const baseline = step === 0 ? size / 2 : end;
  if (step === 4) {
    if (!field) {
      for (let i = 0; i < side; i++) {
        const t = i / (side - 1);
        row(inset + i, 1, mix(c, a, t), mix(d, b, t));
      }
      field = ctx.getImageData(inset, inset, side, side);
    } else {
      ctx.putImageData(field, inset, inset);
    }
  }
  if (step > 0) {
    ctx.strokeStyle = "#84d6df99";
    ctx.lineWidth = 4;
    ctx.strokeRect(inset, inset, side, side);
  }
  if (step === 0 || step === 2 || step === 3) {
    row(baseline - 25, 50, a, b);
    if (step > 0) row(inset - 25, 50, c, d);
  }
  if (step === 3) {
    const vertical = ctx.createLinearGradient(0, inset, 0, end);
    vertical.addColorStop(0, gray(top));
    vertical.addColorStop(1, gray(bottom));
    ctx.fillStyle = vertical;
    ctx.fillRect(px - 25, inset, 50, side);
  } else if (step >= 2) {
    ctx.save();
    if (step === 2) ctx.setLineDash([12, 12]);
    ctx.strokeStyle = "#84d6df";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(px, inset);
    ctx.lineTo(px, end);
    ctx.stroke();
    ctx.restore();
  }
  point(inset, baseline, a, "#84d6df", 35);
  point(end, baseline, b, "#84d6df", 35);
  if (step > 0) {
    point(inset, inset, c, "#84d6df", 35);
    point(end, inset, d, "#84d6df", 35);
  }
  if (step >= 2) {
    point(px, inset, top, "#84d6df");
    point(px, end, bottom, "#84d6df");
  }
  if (step >= 3) point(px, py, value, "#c4eb7d");
}

export function showBilinear(stage: number) {
  step = stage;
  slide.dataset.step = String(step);
  if (step === 0) xInput.value = yInput.value = "50";
  slide.querySelector("h3")!.textContent = stages[step][0];
  slide.querySelector("p")!.textContent = stages[step][1];
  corners[2].hidden = corners[3].hidden = step === 0;
  document.getElementById("horizontal")!.hidden = step < 2;
  document.getElementById("vertical")!.hidden = step < 3;
  canvas.classList.toggle("active", step >= 2);
  draw();
}

function move(event: PointerEvent) {
  const rect = canvas.getBoundingClientRect();
  xInput.valueAsNumber = Math.round(((event.clientX - rect.left) / rect.width * size - inset) / side * 100);
  if (step >= 3) yInput.valueAsNumber = Math.round((end - (event.clientY - rect.top) / rect.height * size) / side * 100);
  draw();
}
canvas.addEventListener("pointerdown", event => {
  if (step < 2 || !event.isPrimary || event.button !== 0) return;
  canvas.setPointerCapture(event.pointerId);
  move(event);
});
canvas.addEventListener("pointermove", event => {
  if (canvas.hasPointerCapture(event.pointerId)) move(event);
});
canvas.addEventListener("click", event => {
  if (step >= 2) event.stopPropagation();
});
xInput.addEventListener("input", draw);
yInput.addEventListener("input", draw);
