declare function makeProgram(gl: WebGL2RenderingContext, source: string): WebGLProgram;

const stages = [
  ["从静止的噪声图开始", "先选一块亮色区域，记住它的位置和轮廓。", "上一页的极光配色"],
  ["让整张图平移", "让所有像素的采样位置随时间向上移动相同的距离，画面就会整体向下滑动。", "位置在变，轮廓不变。"],
  ["用噪声扭曲画面", "用两组随时间变化的噪声，分别控制水平和竖直偏移。每个位置的偏移不同，色块就会弯曲。", "把扭曲强度调到 0，就回到了平移。"]
];

export function setupMotion(source: string, grainOrigin: number) {
  const slide = document.getElementById("motion")!;
  const canvas = slide.querySelector("canvas")!;
  const caption = slide.querySelector("figcaption")!;
  const pause = slide.querySelector("button")!;
  const slider = slide.querySelector("input")!;
  const label = slide.querySelector("label")!;
  const gl = canvas.getContext("webgl2");
  if (!gl) {
    caption.textContent = "此演示需要 WebGL 2。";
    return () => {};
  }
  const program = makeProgram(gl, source);
  gl.useProgram(program);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  gl.uniform2f(uniform("uResolution"), canvas.width, canvas.height);
  gl.uniform1f(uniform("grainOrigin"), grainOrigin);
  gl.uniform1i(uniform("useGrid"), 1);
  gl.uniform1f(uniform("uControl"), 8);
  const time = uniform("uTime");
  const strength = uniform("strength");

  let stage = -1, seconds = 0, last = 0, frame = 0;
  let paused = false;
  const draw = () => {
    gl.uniform1f(time, seconds);
    gl.uniform1f(strength, stage === 2 ? slider.valueAsNumber : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const tick = (now: number) => {
    seconds += Math.max(0, now - last) / 1000;
    last = now;
    draw();
    frame = requestAnimationFrame(tick);
  };
  function playback() {
    cancelAnimationFrame(frame);
    pause.textContent = paused ? "继续" : "暂停";
    last = performance.now();
    draw();
    if (!paused && stage > 0) frame = requestAnimationFrame(tick);
  }
  pause.onclick = () => {
    paused = !paused;
    playback();
    pause.blur();
  };
  slider.oninput = () => {
    slide.querySelector("output")!.value = slider.valueAsNumber.toFixed(1);
    draw();
  };
  slider.onpointerup = () => slider.blur();

  return (next: number) => {
    if (slide.hidden) {
      cancelAnimationFrame(frame);
      stage = -1;
      return;
    }
    // Preserve time and pause state when comparing translation with warping.
    if (next === 0 || stage < 1) {
      seconds = 0;
      paused = false;
    }
    stage = next;
    if (stage === 2) {
      slider.value = "1.8";
      slide.querySelector("output")!.value = "1.8";
    }
    const [title, explanation, note] = stages[stage];
    slide.querySelector("h3")!.textContent = title;
    slide.querySelector("p")!.textContent = explanation;
    caption.textContent = note;
    label.hidden = stage !== 2;
    pause.hidden = stage === 0;
    playback();
  };
}
