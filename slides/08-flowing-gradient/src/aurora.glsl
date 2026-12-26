vec3 getColor(float n) {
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
  return col;
}
