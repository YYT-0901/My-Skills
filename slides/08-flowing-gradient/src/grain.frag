float hash(vec2 pixel) {
  vec3 p = fract(pixel.xyx * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

void main() {
  // Zoom about the same pixel center, keeping Course 07's hash inputs.
  vec2 center = 0.5 * uResolution;
  vec2 pixel = center + (gl_FragCoord.xy - center) / uControl;
  float gray = hash(floor(pixel) + 0.5);
  outColor = vec4(vec3(gray), 1.0);
}
