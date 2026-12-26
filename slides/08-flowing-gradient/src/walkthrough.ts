import hljs from "highlight.js/lib/core";
import glsl from "highlight.js/lib/languages/glsl";
import hashSource from "./hash.glsl?raw";
import valueNoise from "./noise.glsl?raw";
import getColor from "./aurora.glsl?raw";
import "./walkthrough.css";

declare function makeProgram(gl: WebGL2RenderingContext, source: string): WebGLProgram;
hljs.registerLanguage("glsl", glsl);

type Lesson = {
  source: string;
  cues: [line: string, count: number, title: string, caption: string, example?: string][];
};

const linear = `void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec2 p = uv * 8.0;
  vec2 id = floor(p);
  vec2 f = fract(p);

  float a = hash(id);
  float b = hash(id + vec2(1.0, 0.0));
  float c = hash(id + vec2(0.0, 1.0));
  float d = hash(id + vec2(1.0, 1.0));
  float bottom = mix(a, b, f.x);
  float top = mix(c, d, f.x);
  float n = mix(bottom, top, f.y);
  outColor = vec4(vec3(n), 1.0);
}`;
const noiseExample = valueNoise + `
void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  float n = valueNoise(uv * 8.0);
  outColor = vec4(vec3(n), 1.0);
}`;
const colorExample = getColor + `
void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  float n = valueNoise(uv * 8.0);
  outColor = vec4(getColor(n), 1.0);
}`;
const lessons: Record<string, Lesson> = {
  bilinear: {
    source: `void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;

  float a = $a, b = $b;
  float c = $c, d = $d;
  float bottom = mix(a, b, uv.x);
  float top = mix(c, d, uv.x);
  float n = mix(bottom, top, uv.y);

  outColor = vec4(vec3(n), 1.0);
}`,
    cues: [
      ["float bottom", 2, "先用横向位置算出两个灰度值", "上下两排都用同一个横向位置 uv.x。"],
      ["float n", 1, "再用纵向位置做第三次插值", "uv.y 从 0 变到 1，灰度从下排过渡到上排。"]
    ]
  },
  noise: {
    source: linear,
    cues: [
      ["vec2 p", 3, "找到当前片元所在的网格单元", "floor 确定单元，fract 给出单元内的位置。"],
      ["float a", 4, "计算四个采样点的灰度值", "相邻单元共用一条边上的两个采样点。"]
    ]
  },
  smooth: {
    source: linear.replace("vec2 f = fract(p);", "vec2 f = smoothstep(0.0, 1.0, fract(p));"),
    cues: [
      ["vec2 f", 1, "用 smoothstep() 调整插值权重", "把高亮行右侧改成 fract(p)，对比折痕。"],
      ["float n = valueNoise", 1, "把插值过程封装成 valueNoise()", "传入二维坐标 p，返回该位置的灰度值。", noiseExample]
    ]
  },
  palette: {
    source: `void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  float n = valueNoise(uv * 8.0);
  vec3 navy = vec3(0.018, 0.035, 0.18);
  vec3 blue = vec3(0.15, 0.24, 1.0);
  vec3 mint = vec3(0.0, 0.90, 0.85);
  vec3 lime = vec3(0.90, 1.0, 0.54);

  vec3 col = mix(navy, blue,
                 smoothstep(0.15, 0.45, n));
  col = mix(col, mint,
            smoothstep(0.41, 0.64, n));
  col = mix(col, lime,
            smoothstep(0.60, 0.82, n));
  outColor = vec4(col, 1.0);
}`,
    cues: [
      ["vec3 navy", 4, "定义极光配色", "四种颜色分别对应从暗到亮的区域。"],
      ["vec3 col", 6, "用灰度值混合颜色", "每次混合都用同一个灰度值 n。"],
      ["outColor = vec4(getColor", 1, "把上色过程封装成 getColor()", "传入灰度值 n，返回对应的 RGB 颜色。", colorExample]
    ]
  },
  motion: {
    source: `void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec2 p = (uv - 0.5) * 3.5;
  float t = uTime * 0.18;

  float x = valueNoise(p + vec2(t, 4.0));
  float y = valueNoise(p + vec2(8.0, -t));
  vec2 flow = vec2(x, y) - 0.5;

  vec2 offset = 1.8 * flow;
  vec2 q = p + offset + vec2(2.0, t);
  float n = valueNoise(q);
  outColor = vec4(getColor(n), 1.0);
}`,
    cues: [
      ["float x", 3, "用两组噪声控制偏移方向", "减去 0.5，让偏移量有正有负。"],
      ["vec2 offset", 3, "扭曲噪声的采样位置", "把 1.8 改为 0.0，就只剩下平移。"]
    ]
  }
};

export const codeSteps = (id: string) => lessons[id]?.cues.length ?? 0;
const view = document.getElementById("walkthrough")!;
const canvas = view.querySelector("canvas")!;
let editorContext: WebGL2RenderingContext | null = null;
const input = view.querySelector("textarea")!;
const pre = view.querySelector("pre")!;
const block = view.querySelector<HTMLElement>(".shader-block")!;
const status = view.querySelector("output")!;
const drafts = new Map<string, string>();
let current = "";
let original = "";
let program: WebGLProgram | undefined;
let time: WebGLUniformLocation | null = null;
let frame = 0, start = 0, timer = 0;
let cue: Lesson["cues"][number];

function draw(now: number) {
  const gl = editorContext;
  if (!gl || !program) return;
  gl.uniform1f(time, 4.9 + (now - start) / 1000);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  if (current === "motion") frame = requestAnimationFrame(draw);
}

function run() {
  const gl = editorContext;
  clearTimeout(timer);
  if (!gl || !current) return;
  try {
    // Each function is defined either in the editor or in the shared shader prelude.
    const helpers = hashSource
      + (original === noiseExample ? "" : valueNoise)
      + (original === colorExample ? "" : getColor);
    const next = makeProgram(gl, helpers + "\n#line 1\n" + input.value);
    gl.useProgram(next);
    if (program) gl.deleteProgram(program);
    program = next;
    const uniform = (name: string) => gl.getUniformLocation(next, name);
    gl.uniform2f(uniform("uResolution"), canvas.width, canvas.height);
    gl.uniform1f(uniform("grainOrigin"), current === "motion" ? 0 : grainOrigin);
    time = uniform("uTime");
    status.textContent = "";
    cancelAnimationFrame(frame);
    draw(performance.now());
  } catch (error) {
    status.textContent = String(error);
  }
}

function syncScroll() {
  pre.scrollTop = input.scrollTop;
  pre.scrollLeft = input.scrollLeft;
  block.style.setProperty("--scroll", input.scrollTop + "px");
}
function highlight() {
  pre.innerHTML = hljs.highlight(input.value, { language: "glsl" }).value + "\n";
  const lines = input.value.split("\n");
  const row = lines.findIndex(line => line.trimStart().startsWith(cue[0]));
  const definition = lines.findIndex(line => /^\s*(float valueNoise|vec3 getColor)\(/.test(line));
  block.classList.toggle("with-definition", definition >= 0);
  block.style.setProperty("--definition", String(definition));
  block.style.setProperty("--row", String(Math.max(0, row)));
  block.style.setProperty("--rows", String(row < 0 ? 0 : cue[1]));
  syncScroll();
}
input.oninput = () => {
  drafts.set(current, input.value);
  highlight();
  clearTimeout(timer);
  timer = window.setTimeout(run, 180);
};
input.onscroll = syncScroll;
input.onkeydown = event => {
  if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    run();
  }
};
view.querySelector<HTMLButtonElement>(".run")!.onclick = run;
view.querySelector<HTMLButtonElement>(".reset")!.onclick = () => {
  drafts.delete(current);
  input.value = original;
  highlight();
  run();
};

let grainOrigin = 0;
export function showCode(id: string, step: number, origin: number, samples?: Float32Array) {
  clearTimeout(timer);
  cancelAnimationFrame(frame);
  view.hidden = !id;
  if (!id) {
    current = "";
    return;
  }
  const gl = editorContext ??= canvas.getContext("webgl2", { preserveDrawingBuffer: true });
  grainOrigin = origin;
  const lesson = lessons[id];
  cue = lesson.cues[step];
  original = cue[4] ?? lesson.source;
  const draftKey = cue[4] ? id + ":" + step : id;
  if (id === "bilinear" && samples) {
    const lower = 5 * 9 + 6;
    const indices = [lower, lower + 1, lower + 9, lower + 10];
    original = original.replace(/\$([abcd])/g, (_, name: string) =>
      samples[indices["abcd".indexOf(name)]].toFixed(2));
  }
  if (current !== draftKey) {
    start = performance.now();
    if (program && gl) {
      gl.deleteProgram(program);
      program = undefined;
      gl.clear(gl.COLOR_BUFFER_BIT);
    }
  }
  current = draftKey;
  view.querySelector("h2")!.textContent = cue[2];
  view.querySelector("figcaption")!.textContent = cue[3];
  input.value = drafts.get(draftKey) ?? original;
  input.scrollTop = input.scrollLeft = 0;
  block.classList.toggle("compact", original === colorExample);
  block.style.setProperty("--lines", String(original.split("\n").length));
  highlight();
  if (!gl || !samples) status.textContent = "此演示需要 WebGL 2。";
  else run();
}
