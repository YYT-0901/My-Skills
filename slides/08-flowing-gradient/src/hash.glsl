// A nonzero origin aligns cell (0, 0) with the first pixel center in slide 2's crop.
uniform float grainOrigin;

float hash(vec2 cell) {
  cell += grainOrigin;
  vec3 p = fract(cell.xyx * 0.1031);
  p += dot(p, p.yzx + 33.33);
  float n = fract((p.x + p.y) * p.z);
  // Match the displayed 8-bit shades rounded to hundredths on slides 3–5.
  if (grainOrigin > 0.0) return round(round(n * 255.0) * (100.0 / 255.0)) / 100.0;
  return n;
}
