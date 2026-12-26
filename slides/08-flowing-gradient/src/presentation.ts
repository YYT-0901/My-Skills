import { codeSteps, showCode } from "./walkthrough";
import hashSource from "./hash.glsl?raw";
import noiseHelpers from "./noise.glsl?raw";
import aurora from "./aurora.glsl?raw";
import { setupPalette } from "./palette";
import smoothSource from "./smooth.frag?raw";
import { setupNoise } from "./noise";
import { setCorners, showBilinear } from "./bilinear";
import { setShades, showBlend } from "./interpolation";
import grainSource from "../../07-grainy-gradient/src/random.frag?raw";
import { setupMotion } from "./motion";
import flow from "./flow.frag?raw";

declare function makeProgram(gl: WebGL2RenderingContext, source: string): WebGLProgram;

const main = document.querySelector("main")!;
const slides = Array.from(main.querySelectorAll("section"));
const result = document.getElementById("result")!;
const previous = document.getElementById("previous")!;
const next = document.getElementById("next")!;
const counter = document.getElementById("counter")!;
const fullscreen = document.getElementById("fullscreen")!;
const exporting = new URLSearchParams(location.search).has("export");
const requested = Number(/^#slide-(\d+)$/.exec(location.hash)?.[1]);
const startSlide = slides[requested] ? requested : 0;
const embedded = new URLSearchParams(location.search).has("embed");
const active = (id: string) => !embedded || slides[startSlide].id === id;
let index = startSlide;

const openingTime = 4.9;
const flowSource = aurora + hashSource + noiseHelpers + flow;
function setupAnimation() {
  const canvas = result.querySelector("canvas")!;
  const gl = canvas.getContext("webgl2");
  if (!gl) {
    canvas.replaceWith(document.querySelector("#cover img")!.cloneNode());
    result.querySelector("figcaption")!.textContent = "当前浏览器不支持 WebGL 2，已显示静态预览。";
    return () => {};
  }
  const program = makeProgram(gl, flowSource);
  gl.useProgram(program);
  const resolution = gl.getUniformLocation(program, "uResolution");
  const time = gl.getUniformLocation(program, "uTime");
  gl.uniform1f(gl.getUniformLocation(program, "uControl"), 3.5);
  gl.uniform1f(gl.getUniformLocation(program, "strength"), 1.8);

  let frame = 0;
  let start = 0;
  const draw = (now: number) => {
    const size = Math.max(1, Math.round(canvas.clientWidth * devicePixelRatio));
    if (canvas.width !== size) canvas.width = canvas.height = size;
    gl.viewport(0, 0, size, size);
    gl.uniform2f(resolution, size, size);
    gl.uniform1f(time, openingTime + (now - start) / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    frame = requestAnimationFrame(draw);
  };
  return () => {
    cancelAnimationFrame(frame);
    if (!result.hidden) {
      start = performance.now();
      draw(start);
    }
  };
}

const grain = document.getElementById("grain")!;
// Keep the original Course 07 pixel coordinates used by the following slides.
const origin = 252;
const grainOrigin = origin + 0.5;
function setupGrain() {
  const canvas = grain.querySelector("canvas")!;
  const caption = grain.querySelector("figcaption")!;
  const source = document.createElement("canvas");
  source.width = source.height = 513;
  const gl = source.getContext("webgl2");
  if (!gl) {
    document.querySelector("#motion figcaption")!.textContent = "此演示需要 WebGL 2。";
    document.querySelector("#noise figcaption")!.textContent = "此演示需要 WebGL 2。";
    setShades(51, 204);
    setCorners(51, 204, 230, 76);
    caption.textContent = "此演示需要 WebGL 2。";
    return;
  }
  gl.useProgram(makeProgram(gl, grainSource));
  // Only draw the 9 × 9 samples required for 8 × 8 interpolation regions.
  gl.viewport(origin, origin, 9, 9);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  // Show the lower 8 × 8 samples. Slide 5 also needs the top and right boundaries.
  canvas.getContext("2d")!.drawImage(source, origin, source.height - origin - 8, 8, 8, 0, 0, 8, 8);
  const pixels = new Uint8Array(9 * 9 * 4);
  gl.readPixels(origin, origin, 9, 9, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
  const samples = pixels.filter((_, i) => i % 4 === 0);
  gridValues = Float32Array.from(samples, v => Math.round(v * 100 / 255) / 100);
  const lower = 5 * 9 + 6;
  setShades(samples[lower], samples[lower + 1]);
  setCorners(samples[lower], samples[lower + 1], samples[lower + 9], samples[lower + 10]);
  if (embedded) gl.getExtension("WEBGL_lose_context")?.loseContext();
  if (active("noise") || active("smooth")) syncNoise = setupNoise(samples, 6, 5);
  setupSmooth();
  if (active("motion")) syncMotion = setupMotion(flowSource, grainOrigin);
}

let syncNoise: ((step: number, animate: boolean) => void) | undefined;
const smooth = document.getElementById("smooth")!;
const wipe = smooth.querySelector<HTMLElement>(".wipe")!;
const split = wipe.querySelector("input")!;
const smoothCaption = smooth.querySelector("figcaption")!;
let smoothReady = false;

let showPalette: ((step: number) => void) | undefined;
function setupSmooth() {
  if (active("smooth")) initSmooth(smooth.querySelector<HTMLCanvasElement>(".after canvas")!, false);
  if (active("palette")) initSmooth(document.querySelector<HTMLCanvasElement>(".color-preview canvas")!, true);
}

function initSmooth(canvas: HTMLCanvasElement, palette: boolean) {
  const gl = canvas.getContext("webgl2", { preserveDrawingBuffer: true });
  if (!gl) return;
  const program = makeProgram(gl, aurora + hashSource + noiseHelpers + smoothSource);
  gl.useProgram(program);
  gl.uniform2f(gl.getUniformLocation(program, "uResolution"), canvas.width, canvas.height);
  gl.uniform1f(gl.getUniformLocation(program, "grainOrigin"), grainOrigin);
  if (palette) {
    showPalette = setupPalette(gl, program);
  } else {
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    smoothReady = true;
  }
}

function updateSplit() {
  smooth.style.setProperty("--split", split.value + "%");
  // Keep labels on their own side of the divider.
  smooth.querySelector<HTMLElement>(".before span")!.hidden = split.valueAsNumber < 26;
  smooth.querySelector<HTMLElement>(".after span")!.hidden = split.valueAsNumber > 58;
  split.setAttribute("aria-valuetext", `线性插值占左侧 ${split.value}%，平滑插值占右侧 ${100 - split.valueAsNumber}%`);
}
split.addEventListener("input", updateSplit);
split.addEventListener("pointerup", () => split.blur());
function showSmooth(stage: number) {
  smooth.dataset.step = String(stage);
  wipe.hidden = stage !== 1 || !smoothReady;
  split.value = "50";
  updateSplit();
  smoothCaption.textContent = smoothReady ? [
    "观察亮斑的边缘。左图能看到折痕，右图的过渡更平滑。",
    "左右拖动分隔线，对比同一位置的明暗变化。",
    "在横向和纵向插值前，先用 smoothstep() 让插值权重在两端变化得更慢。"
  ][stage] : "此演示需要 WebGL 2。";
}
let syncMotion: ((step: number) => void) | undefined;
let gridValues: Float32Array | undefined;
if (!embedded || startSlide >= 2) setupGrain();
let reveal = 0;
const visualSteps = (slide: HTMLElement) => Number(slide.dataset.reveals ?? 0);
const lastReveal = (slide: HTMLElement) => visualSteps(slide) + codeSteps(slide.id);
function syncReveal(animate: boolean) {
  const slide = slides[index];
  const firstCode = visualSteps(slide) + 1;
  const offset = reveal - firstCode;
  const coding = offset >= 0 && offset < codeSteps(slide.id);
  slide.hidden = coding;
  showCode(coding ? slide.id : "", offset, grainOrigin, gridValues);
  const stage = Math.min(reveal, visualSteps(slide));
  syncNoise?.(stage, animate);
  syncMotion?.(stage);
  if (coding) return;
  if (slide.id === "palette") {
    if (showPalette) showPalette(stage);
    else document.querySelector("#palette figcaption")!.textContent = "此演示需要 WebGL 2。";
  }
  if (slide === smooth) showSmooth(stage);
  if (slide.id === "blend") showBlend(stage);
  if (slide.id === "bilinear") showBilinear(stage);
}
function step(direction: number) {
  const target = reveal + direction;
  if (target < 0) {
    if (index > 0) show(index - 1, lastReveal(slides[index - 1]));
  } else if (target > lastReveal(slides[index])) {
    show(index + 1);
  } else {
    reveal = target;
    syncReveal(true);
  }
}

const syncAnimation = active("result") ? setupAnimation() : () => {};
const pad = (n: number) => String(n).padStart(2, "0");
function show(target: number, opening = 0) {
  if (embedded && target !== startSlide) return;
  if (target < 0 || target >= slides.length) return;
  index = target;
  slides.forEach((slide, i) => slide.hidden = i !== index);
  previous.hidden = embedded || exporting || index === 0;
  next.hidden = embedded || exporting || index === slides.length - 1;
  counter.hidden = embedded || index === 0;
  counter.textContent = pad(index) + "/" + pad(slides.length - 1);
  reveal = opening;
  syncReveal(false);
  syncAnimation();
}

function syncFullscreen() {
  fullscreen.hidden = embedded || exporting || !document.fullscreenEnabled || !!document.fullscreenElement;
}
function enterFullscreen() {
  if (!fullscreen.hidden) document.documentElement.requestFullscreen().catch(() => {
    fullscreen.textContent = "请在浏览器中打开以使用全屏";
  });
}
fullscreen.addEventListener("click", enterFullscreen);
document.addEventListener("fullscreenchange", syncFullscreen);
previous.addEventListener("click", () => show(index - 1));
next.addEventListener("click", () => show(index + 1));
const controls = "button, input, textarea, select, [contenteditable]";
main.addEventListener("click", event => {
  if (!(event.target instanceof Element && event.target.closest(controls))) step(1);
});
document.addEventListener("keydown", event => {
  if (event.ctrlKey || event.metaKey || event.altKey ||
      (event.target instanceof Element && event.target.closest(controls))) return;
  if (event.key.toLowerCase() === "f") return enterFullscreen();
  if (!["ArrowLeft", "ArrowRight", " "].includes(event.key)) return;
  event.preventDefault();
  step(event.key === "ArrowLeft" ? -1 : 1);
});
syncFullscreen();
show(startSlide);
