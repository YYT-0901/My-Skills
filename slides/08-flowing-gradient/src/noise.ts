const captions = [
  "四个采样点围成一个网格单元，单元内的灰度由插值算出。",
  "补上最上面一行和最右边一列，9 × 9 个采样点围出 8 × 8 个网格单元。",
  "每个网格单元都用四个角的灰度值做插值，连起来就是灰度噪声图。"
];

export function setupNoise(samples: Uint8Array, col: number, row: number) {
  const slide = document.getElementById("noise")!;
  const canvas = slide.querySelector("canvas")!;
  const ctx = canvas.getContext("2d")!;
  const caption = slide.querySelector("figcaption")!;
  const size = canvas.width;
  const count = Math.sqrt(samples.length) - 1;
  const cell = size / count;
  const top = count - 1 - row;
  // Canvas rows run downwards, while the sampled WebGL grid starts at the bottom.
  const values = Array.from(samples, byte => Math.round(byte * 100 / 255) / 100);
  const at = (x: number, y: number) => values[(count - y) * (count + 1) + x];
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;

  // Render once so the zoom and the final image use exactly the same field.
  const field = document.createElement("canvas");
  field.width = field.height = size;
  const context = field.getContext("2d")!;
  const image = context.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    const v = (y + 0.5) / cell;
    const j = Math.floor(v);
    for (let i = 0; i < count; i++) {
      const a = at(i, j + 1), b = at(i + 1, j + 1);
      const c = at(i, j), d = at(i + 1, j);
      for (let x = 0; x < cell; x++) {
        const offset = (y * size + i * cell + x) * 4;
        const u = (x + 0.5) / cell;
        const gray = Math.round(255 * mix(mix(a, b, u), mix(c, d, u), 1 - (v - j)));
        image.data[offset] = image.data[offset + 1] = image.data[offset + 2] = gray;
        image.data[offset + 3] = 255;
      }
    }
  }
  context.putImageData(image, 0, 0);
  const before = document.querySelector<HTMLCanvasElement>("#smooth .before canvas")!;
  before.getContext("2d")!.drawImage(field, 0, 0);

  function draw(zoom: number, guides: number) {
    const span = cell + (size - cell) * zoom;
    const scale = size / span;
    const width = cell * scale;
    const x = col * zoom * cell * scale;
    const y = top * zoom * cell * scale;
    ctx.drawImage(field, col * cell * (1 - zoom), top * cell * (1 - zoom), span, span, 0, 0, size, size);
    if (!guides) return;
    ctx.save();
    ctx.globalAlpha = guides;
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#84d6dfba";
    for (let i = 1; i < count; i++) {
      const u = x + (i - col) * width;
      const v = y + (i - top) * width;
      ctx.beginPath();
      ctx.moveTo(u, 0); ctx.lineTo(u, size);
      ctx.moveTo(0, v); ctx.lineTo(size, v);
      ctx.stroke();
    }
    // Neighboring units share these samples, including the outer boundaries.
    if (zoom > 0) {
      ctx.fillStyle = "#84d6df";
      ctx.strokeStyle = "#111416";
      ctx.lineWidth = 3;
      for (let i = 0; i <= count; i++) {
        for (let j = 0; j <= count; j++) {
          ctx.beginPath();
          ctx.arc(x + (i - col) * width, y + (j - top) * width, 8, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fill();
        }
      }
    }
    ctx.strokeStyle = "#111416";
    ctx.lineWidth = 10;
    ctx.strokeRect(x, y, width, width);
    ctx.strokeStyle = "#c4eb7d";
    ctx.lineWidth = 6;
    ctx.strokeRect(x, y, width, width);
    for (const [dx, dy, name] of [[0,1,"A"], [1,1,"B"], [0,0,"C"], [1,0,"D"]] as const) {
      const px = x + dx * width, py = y + dy * width;
      ctx.fillStyle = "#c4eb7d";
      ctx.beginPath();
      ctx.arc(px, py, 10, 0, Math.PI * 2);
      ctx.fill();
      if (zoom === 0) {
        ctx.fillStyle = "#111416e6";
        const lx = dx ? size - 241 : 24, ly = dy ? size - 100 : 24;
        ctx.fillRect(lx, ly, 217, 76);
        ctx.font = "44px ui-monospace, monospace";
        ctx.fillStyle = "#eef1f4";
        ctx.fillText(name + " " + at(col + dx, top + dy).toFixed(2), lx + 25, ly + 53);
      }
    }
    ctx.restore();
  }

  let frame = 0, zoom = 0, guides = 1;
  return (step: number, animate: boolean) => {
    cancelAnimationFrame(frame);
    if (slide.hidden) return;
    caption.textContent = captions[step];
    const from = zoom, opacity = guides;
    const target = step === 0 ? 0 : 1;
    const duration = animate && !matchMedia("(prefers-reduced-motion: reduce)").matches
      ? (target === from ? 400 : 1400) : 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = duration ? Math.max(0, Math.min(1, (now - start) / duration)) : 1;
      const eased = t * t * (3 - 2 * t);
      zoom = mix(from, target, eased);
      guides = mix(opacity, step === 2 ? 0 : 1, eased);
      draw(zoom, guides);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    tick(start);
  };
}
