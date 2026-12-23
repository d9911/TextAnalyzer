import { EMPTY, fillCells } from '../domain/letters.js';
import { ATLAS_SIDE, FRAGMENT, MAX_PINGS, MAX_QUIET, PING_SECONDS, VERTEX } from './shader.js';

const CELL = { width: 16, height: 28 }; // CSS pixels
const FONT_SIZE = 17;
const FRAME_MS = 1000 / 24;
const LATE_MS = 20;
const LATE_FRAMES = 12;
const NOTHING_TYPED = 'abcdefghijklmnopqrstuvwxyz 0123456789 абвгдежзийклмнопрстуфхцчшщъыьэюя .,!?;: áéíóúñ¿¡';

function createProgram(gl) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
  if (!gl.isContextLost()) console.error('Background is off:', gl.getProgramInfoLog(program));
  return null;
}

/**
 * The bench under the page: the letters of the text itself. A cell is one character, two colours alternate
 * by sentence, a frequent letter is brighter. Without WebGL the page keeps its plain colour.
 */
export function createLetterField({ quiet }) {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas');
  canvas.className = 'letter-field';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);
  const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
  const off = { setText() {}, refresh() {}, ping() {} };
  if (!gl) return off;

  let uniforms;
  let text = '';
  let ratio = Math.min(devicePixelRatio, 2);
  let grid = [0, 0];
  let pings = [];
  let frame = 0;
  let lastDraw = 0;
  let lateFrames = 0;
  let time = 0;

  function addTexture(unit, filter) {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const name of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, name, filter);
    for (const name of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, name, gl.CLAMP_TO_EDGE);
  }

  function setUp() {
    const program = createProgram(gl);
    if (!program) return false;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    uniforms = Object.fromEntries(
      ['atlas', 'cells', 'size', 'cell', 'grid', 'ratio', 'time', 'strength', 'even', 'odd', 'quiet', 'pings'].map((name) => [
        name,
        gl.getUniformLocation(program, `u_${name}`),
      ]),
    );
    addTexture(0, gl.LINEAR);
    addTexture(1, gl.NEAREST);
    gl.uniform1i(uniforms.atlas, 0);
    gl.uniform1i(uniforms.cells, 1);
    gl.uniform2f(uniforms.cell, CELL.width, CELL.height);
    return true;
  }

  /** Draws every used character once; returns their numbers. Zero is an empty cell. */
  function drawAtlas(characters) {
    const width = CELL.width * ratio;
    const height = CELL.height * ratio;
    const atlas = document.createElement('canvas');
    atlas.width = width * ATLAS_SIDE;
    atlas.height = height * ATLAS_SIDE;
    const context = atlas.getContext('2d');
    context.font = `${FONT_SIZE * ratio}px ${getComputedStyle(document.documentElement).getPropertyValue('--mono')}`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    const numbers = new Map([[EMPTY, 0]]);
    for (const character of characters) {
      const number = numbers.size;
      if (numbers.has(character) || number === ATLAS_SIDE ** 2) continue;
      numbers.set(character, number);
      context.fillText(character, ((number % ATLAS_SIDE) + 0.5) * width, (Math.floor(number / ATLAS_SIDE) + 0.5) * height, width);
    }
    gl.activeTexture(gl.TEXTURE0);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
    return numbers;
  }

  function writeCells() {
    const cells = fillCells(text.trim() ? text : NOTHING_TYPED, grid[0] * grid[1]);
    const numbers = drawAtlas(cells.map(({ character }) => character));
    const data = new Uint8Array(cells.length * 4);
    cells.forEach(({ character, sentence, frequency }, i) => {
      data.set([numbers.get(character) ?? 0, (sentence % 2) * 255, frequency * 255, 255], i * 4);
    });
    gl.activeTexture(gl.TEXTURE1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, ...grid, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
  }

  function resize() {
    canvas.width = Math.max(1, Math.round(innerWidth * ratio));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    grid = [Math.ceil(innerWidth / CELL.width), Math.ceil(canvas.clientHeight / CELL.height) || 1];
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uniforms.size, canvas.width / ratio, canvas.height / ratio);
    gl.uniform2f(uniforms.grid, ...grid);
    gl.uniform1f(uniforms.ratio, ratio);
    writeCells();
  }

  function readColors() {
    const style = getComputedStyle(document.documentElement);
    const channels = (name) => {
      const value = parseInt(style.getPropertyValue(name).trim().slice(1), 16) || 0;
      return [value >> 16, (value >> 8) & 255, value & 255].map((channel) => channel / 255);
    };
    gl.uniform3f(uniforms.even, ...channels('--bar'));
    gl.uniform3f(uniforms.odd, ...channels('--bar-alt'));
    gl.uniform1f(uniforms.strength, parseFloat(style.getPropertyValue('--letters')) || 1);
  }

  function draw() {
    if (gl.isContextLost()) return;
    const now = performance.now();
    pings = pings.filter(({ at }) => now - at < PING_SECONDS * 1000);
    const blocks = [...quiet].slice(0, MAX_QUIET).flatMap((element) => {
      const { left, top, width, height } = element.getBoundingClientRect();
      return [left + width / 2, top + height / 2, width / 2, height / 2];
    });
    const circles = pings.flatMap(({ x, y, at }) => [x, y, (now - at) / 1000]);
    gl.uniform4fv(uniforms.quiet, Object.assign(new Float32Array(MAX_QUIET * 4), blocks));
    gl.uniform3fv(uniforms.pings, Object.assign(new Float32Array(MAX_PINGS * 3).fill(PING_SECONDS), circles));
    gl.uniform1f(uniforms.time, time);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /** A weak device cannot keep the pace, so it gets fewer pixels. */
  function watchPace(late) {
    lateFrames = late > LATE_MS ? lateFrames + 1 : 0;
    if (lateFrames < LATE_FRAMES || ratio <= 0.75) return;
    lateFrames = 0;
    ratio = ratio > 1 ? 1 : 0.75;
    resize();
  }

  function loop(now) {
    frame = requestAnimationFrame(loop);
    const passed = now - lastDraw;
    if (passed < FRAME_MS - 2) return;
    if (passed < 1000) watchPace(passed - FRAME_MS);
    time += Math.min(passed, 100) / 1000;
    lastDraw = now;
    draw();
  }

  function update() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (!canvas.checkVisibility() || document.hidden) return;
    if (still.matches) draw();
    else frame = requestAnimationFrame(loop);
  }

  const drawStill = () => frame || draw();

  if (!setUp()) {
    canvas.remove();
    return off;
  }
  readColors();
  resize();
  update();

  new ResizeObserver(() => {
    resize();
    drawStill();
  }).observe(canvas);
  addEventListener('scroll', drawStill, { passive: true });
  document.addEventListener('visibilitychange', update);
  for (const query of [still, matchMedia('(forced-colors: active)'), matchMedia('(prefers-contrast: more)')]) {
    query.addEventListener('change', update);
  }
  canvas.addEventListener('webglcontextlost', (event) => event.preventDefault());
  canvas.addEventListener('webglcontextrestored', () => {
    setUp();
    readColors();
    resize();
    update();
  });
  document.fonts.load(`${FONT_SIZE}px "JetBrains Mono"`, 'aя').then(() => {
    writeCells();
    drawStill();
  }, console.error);

  return {
    setText(next) {
      if (next === text) return;
      text = next;
      writeCells();
      drawStill();
    },
    /** Reads the colours again after a change of the theme. */
    refresh() {
      readColors();
      drawStill();
    },
    /** Sends a circle of light from a point of the window. */
    ping({ x, y }) {
      if (still.matches) return;
      pings = [...pings, { x, y, at: performance.now() }].slice(-MAX_PINGS);
    },
  };
}
