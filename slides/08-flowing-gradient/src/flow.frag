uniform bool useGrid;
uniform float strength;

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec2 p = (uv - 0.5) * uControl;
  float t = uTime * 0.18;

  // Two moving noise fields bend the sample position.
  float x = valueNoise(p + vec2(t, 4.0));
  float y = valueNoise(p + vec2(8.0, -t));
  vec2 flow = vec2(x, y) - 0.5;
  vec2 offset = strength * flow;
  float n = useGrid ? valueNoise(uv * 8.0 + offset + vec2(0.0, t))
                    : valueNoise(p + offset + vec2(2.0, t));

  outColor = vec4(getColor(n), 1.0);
}
