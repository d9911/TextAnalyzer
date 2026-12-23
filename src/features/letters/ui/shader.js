export const MAX_QUIET = 8;
export const MAX_PINGS = 6;
export const PING_SECONDS = 2.2;
export const ATLAS_SIDE = 16; // glyphs in a row and in a column of the atlas

export const VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

export const FRAGMENT = `
precision highp float;

uniform sampler2D u_atlas;
uniform sampler2D u_cells;  // glyph, sentence, frequency
uniform vec2 u_size;        // CSS pixels
uniform vec2 u_cell;
uniform vec2 u_grid;
uniform float u_ratio;
uniform float u_time;
uniform float u_strength;
uniform vec3 u_even;
uniform vec3 u_odd;
uniform vec4 u_quiet[${MAX_QUIET}]; // centre and half size of a block that needs silence
uniform vec3 u_pings[${MAX_PINGS}]; // place and age

void main() {
  vec2 p = vec2(gl_FragCoord.x, u_size.y * u_ratio - gl_FragCoord.y) / u_ratio;
  vec2 id = floor(p / u_cell);
  vec2 c = (id + 0.5) * u_cell;
  vec4 cell = texture2D(u_cells, (id + 0.5) / u_grid);
  float glyph = floor(cell.r * 255.0 + 0.5);
  if (glyph < 0.5) discard;

  // Two slow waves of light cross the letters; a frequent letter answers them more.
  float wave = sin(c.x * 0.0052 + c.y * 0.0085 - u_time * 0.42) * sin(c.x * -0.0036 + c.y * 0.0110 + u_time * 0.29);
  float light = 0.05 + 0.05 * cell.b + 0.34 * smoothstep(0.1, 1.0, wave) * (0.3 + 0.7 * cell.b);

  float ring = 0.0;
  for (int i = 0; i < ${MAX_PINGS}; i++) {
    float age = u_pings[i].z;
    float left = clamp(1.0 - age / ${PING_SECONDS.toFixed(1)}, 0.0, 1.0);
    float from = (distance(c, u_pings[i].xy) - age * 520.0) / 42.0;
    ring += exp(-from * from) * left;
  }
  ring = min(ring, 1.0);

  // Letters fade next to the content, so they never compete with it.
  float quiet = 1.0;
  for (int i = 0; i < ${MAX_QUIET}; i++) {
    vec2 d = max(abs(c - u_quiet[i].xy) - u_quiet[i].zw, 0.0);
    if (u_quiet[i].z > 0.0) quiet = min(quiet, smoothstep(0.0, 64.0, length(d)));
  }
  light = (light + ring * 0.6) * mix(0.11, 1.0, quiet) * u_strength;

  vec2 inside = fract(p / u_cell) + vec2(0.0, ring * 0.14);
  vec2 place = vec2(mod(glyph, ${ATLAS_SIDE}.0), floor(glyph / ${ATLAS_SIDE}.0));
  float mask = inside.y < 1.0 ? texture2D(u_atlas, (place + inside) / ${ATLAS_SIDE}.0).a : 0.0;
  gl_FragColor = vec4(mix(u_even, u_odd, cell.g), 1.0) * mask * light;
}`;
