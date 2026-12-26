uniform int stage;
uniform bool ramp;

// Only the palette demonstration needs the intermediate color stops.
vec3 previewColor(float n) {
  if (stage == 0) return vec3(n);
  if (stage == 3) return getColor(n);
  vec3 navy = vec3(0.018, 0.035, 0.18);
  vec3 blue = vec3(0.15, 0.24, 1.0);
  vec3 mint = vec3(0.0, 0.90, 0.85);
  vec3 col = mix(navy, blue, smoothstep(0.15, 0.45, n));
  if (stage == 1) return col;
  return mix(col, mint, smoothstep(0.41, 0.64, n));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  float n = ramp ? uv.x : valueNoise(uv * 8.0);
  outColor = vec4(previewColor(n), 1.0);
}
