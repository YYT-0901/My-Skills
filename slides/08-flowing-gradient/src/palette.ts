const slide = document.getElementById("palette")!;
const preview = slide.querySelector<HTMLCanvasElement>(".color-preview canvas")!;
const point = slide.querySelector<HTMLElement>(".color-preview i")!;
const marker = slide.querySelector<HTMLElement>(".ramps i")!;
const ramp = slide.querySelector<HTMLCanvasElement>(".ramps canvas")!.getContext("2d")!;
const [gray, color] = Array.from(slide.querySelectorAll("output"));
const swatch = slide.querySelector("b")!;
const captions = [
  ["从灰度值开始", "每个像素都有一个灰度值。越接近 0 越暗，越接近 1 越亮。"],
  ["从深蓝到亮蓝", "把暗部设为深蓝，随着灰度值增大，逐渐过渡到亮蓝。"],
  ["加入青绿色", "灰度值从 0.41 增加到 0.64 时，逐渐混入青绿色。"],
  ["点亮高光", "灰度值从 0.60 增加到 0.82 时，逐渐混入黄绿色，得到封面的极光配色。"]
];

export function setupPalette(gl: WebGL2RenderingContext, program: WebGLProgram) {
  const size = preview.width;
  const stage = gl.getUniformLocation(program, "stage");
  const isRamp = gl.getUniformLocation(program, "ramp");
  const shades = new Uint8Array(size * size * 4);
  const pixel = new Uint8Array(4);
  let x = size / 2, y = size / 2;
  function inspect() {
    const v = shades[(y * size + x) * 4] / 255;
    gl.readPixels(x, y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
    gray.value = v.toFixed(2);
    color.value = "#" + Array.from(pixel.slice(0, 3), n => n.toString(16).padStart(2, "0")).join("").toUpperCase();
    swatch.style.background = color.value;
    marker.style.left = v * 100 + "%";
    point.style.left = (x + .5) / size * 100 + "%";
    point.style.top = (1 - (y + .5) / size) * 100 + "%";
  }
  preview.addEventListener("pointermove", event => {
    const rect = preview.getBoundingClientRect();
    const coord = (t: number) => Math.min(size - 1, Math.max(0, Math.floor(t * size)));
    x = coord((event.clientX - rect.left) / rect.width);
    y = coord((rect.bottom - event.clientY) / rect.height);
    point.hidden = false;
    inspect();
  });
  preview.addEventListener("pointerleave", () => point.hidden = true);

  // Capture the original brightness once, before any color stops are applied.
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.readPixels(0, 0, size, size, gl.RGBA, gl.UNSIGNED_BYTE, shades);
  return (step: number) => {
    slide.querySelector("h3")!.textContent = captions[step][0];
    slide.querySelector("p")!.textContent = captions[step][1];
    gl.uniform1i(stage, step);
    gl.uniform1i(isRamp, 1);
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(0, 0, size, 1);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.disable(gl.SCISSOR_TEST);
    ramp.drawImage(preview, 0, size - 1, size, 1, 0, 0, size, 1);
    gl.uniform1i(isRamp, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    inspect();
  };
}
