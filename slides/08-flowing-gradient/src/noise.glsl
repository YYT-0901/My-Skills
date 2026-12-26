float valueNoise(vec2 p) {
  vec2 id = floor(p);
  vec2 f = smoothstep(0.0, 1.0, fract(p));
  float a = hash(id);
  float b = hash(id + vec2(1.0, 0.0));
  float c = hash(id + vec2(0.0, 1.0));
  float d = hash(id + vec2(1.0, 1.0));
  float bottom = mix(a, b, f.x);
  float top = mix(c, d, f.x);
  return mix(bottom, top, f.y);
}
