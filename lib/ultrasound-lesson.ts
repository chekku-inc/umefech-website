import { clamp, ease, type Motion } from './clinic-motion';
import { ARC, BEAMS, FF, FS, FV, R0, R1, TOP, VS } from './ultrasound-shaders';

/*
 * Interactive ultrasound lesson, drawn with WebGL2. Scrolling through the section plays its four steps:
 * the transducer opens, the pulse travels, the slice moves and the volume is built. Dragging turns the
 * model. The meshes and the distance volume come in one file: a JSON header followed by the buffers.
 */
type Mesh = { p: number; q: number; i: number; c: number; n: number; w: number };
type Volume = { p: number; d: [number, number, number] };
type Part = { vao: WebGLVertexArrayObject; count: number; type: number };
type Program = { program: WebGLProgram; at: Record<string, WebGLUniformLocation | null> };
type Paint = { travel?: number; alpha?: number; glow?: number; gloss?: number; ghost?: boolean; cut?: boolean };
type View = typeof SHOTS[number];

/* Camera and layers of each step. fan, baby, cut, ghost and probe say how present each layer is. */
const SHOTS = [
  { az: .5, el: .12, d: 530, z: 160, x: 0, w: .82, fan: 0, baby: 0, cut: 0, ghost: 0, probe: 1, sx: 0, mx: 0, my: .06, lift: 0 },
  { az: .14, el: .1, d: 560, z: 86, x: 0, w: .98, fan: 1, baby: 1, cut: 1, ghost: .25, probe: 0, sx: .3, mx: .16, my: .2, lift: 0 },
  { az: .52, el: .3, d: 560, z: 80, x: 0, w: .98, fan: 1, baby: 1, cut: 1, ghost: .3, probe: 0, sx: .3, mx: .16, my: .2, lift: 0 },
  { az: .42, el: .5, d: 470, z: 44, x: 2, w: 1.05, fan: 1, baby: 1, cut: 1, ghost: .12, probe: 0, sx: 0, mx: 0, my: .08, lift: 0 },
];
const BUILT = { ...SHOTS[3], d: 296, x: -6, z: 14, el: .72, lift: 260, fan: 0, cut: 0, ghost: 0 };
const PULSE_END = 300, PULSE_REST = 45; // travel of one pulse and the quiet gap before the next one
const FOV = .5;

type Vec = [number, number, number];
const multiply = (a: Float32Array, b: Float32Array) => {
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) out[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k];
  return out;
};
const lookAt = (eye: Vec, target: Vec) => {
  const unit = (v: Vec) => { const l = Math.hypot(...v); return v.map(x => x / l) as Vec; };
  const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const z = unit([eye[0] - target[0], eye[1] - target[1], eye[2] - target[2]]), x = unit(cross([0, 0, 1], z)), y = cross(z, x);
  return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1]);
};
const perspective = (aspect: number, near = 20, far = 1600) => {
  const t = 1 / Math.tan(FOV / 2);
  return new Float32Array([t / aspect, 0, 0, 0, 0, t, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0]);
};
const IDENTITY = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);

function compile(gl: WebGL2RenderingContext, vertex: string, fragment: string): Program {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source); gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? 'Shader failed');
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  const at: Program['at'] = {};
  for (let i = 0; i < gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS); i++) {
    const { name } = gl.getActiveUniform(program, i)!;
    at[name.replace('[0]', '')] = gl.getUniformLocation(program, name);
  }
  return { program, at };
}

function load(gl: WebGL2RenderingContext, file: ArrayBuffer) {
  const bin = new Uint8Array(file), headerLength = new DataView(file).getUint32(0, true), start = 4 + headerLength;
  const { sdf, ...meshes } = JSON.parse(new TextDecoder().decode(bin.subarray(4, start))) as { sdf: Volume } & Record<string, Mesh>;
  const buffer = (target: number, offset: number, length: number) => {
    gl.bindBuffer(target, gl.createBuffer()); gl.bufferData(target, bin.subarray(start + offset, start + offset + length), gl.STATIC_DRAW);
  };
  const parts: Record<string, Part> = {};
  for (const [name, m] of Object.entries(meshes as Record<string, Mesh>)) {
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    buffer(gl.ARRAY_BUFFER, m.p, m.c * 8); gl.vertexAttribPointer(0, 4, gl.SHORT, false, 8, 0); gl.enableVertexAttribArray(0);
    buffer(gl.ARRAY_BUFFER, m.q, m.c * 4); gl.vertexAttribPointer(1, 4, gl.BYTE, true, 4, 0); gl.enableVertexAttribArray(1);
    buffer(gl.ELEMENT_ARRAY_BUFFER, m.i, m.n * m.w);
    parts[name] = { vao, count: m.n, type: m.w === 2 ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT };
  }
  const [x, y, z] = sdf.d, volume = bin.subarray(start + sdf.p, start + sdf.p + x * y * z);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.bindTexture(gl.TEXTURE_3D, gl.createTexture());
  gl.texImage3D(gl.TEXTURE_3D, 0, gl.R8, x, y, z, 0, gl.RED, gl.UNSIGNED_BYTE, volume);
  for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_3D, p, gl.LINEAR);
  for (const p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R]) gl.texParameteri(gl.TEXTURE_3D, p, gl.CLAMP_TO_EDGE);
  const grid: number[] = [], columns = 40;
  for (let i = 0; i < columns; i++) for (let j = 0; j < 2; j++) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [0, 1], [1, 0], [1, 1]]) grid.push((i + a) / columns, (j + b) / 2);
  const fanVao = gl.createVertexArray(); gl.bindVertexArray(fanVao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(grid), gl.STATIC_DRAW); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.enableVertexAttribArray(0);
  /** Signed distance to the baby, in mm, at the nearest sample. */
  const distance = (px: number, py: number, pz: number) => {
    const i = Math.round((px + 78) / 160 * (x - 1)), j = Math.round((py + 36) / 72 * (y - 1)), k = Math.round((pz + 28) / 88 * (z - 1));
    return i < 0 || j < 0 || k < 0 || i >= x || j >= y || k >= z ? 9 : (volume[(k * y + j) * x + i] - 128) / 8;
  };
  return { parts, distance, solid: compile(gl, VS, FS), fan: compile(gl, FV, FF), fanVao, fanCount: grid.length / 2 };
}

export function startLesson({ still, morph, pinned }: Motion, modelUrl: string, signal: AbortSignal) {
  const host = document.querySelector<HTMLElement>('.lab')!, canvas = host.querySelector('canvas')!;
  const tabs = [...host.querySelectorAll<HTMLElement>('[role=tab]')], panels = [...host.querySelectorAll<HTMLElement>('[role=tabpanel]')];
  const word = host.querySelector<HTMLElement>('#lab-word')!, monitor = host.querySelector<HTMLElement>('.monitor')!;
  const tags = [...host.querySelectorAll<HTMLElement>('.tag')].map(node => ({ node, x: Number(node.dataset.x), z: Number(node.dataset.z), travel: Number(node.dataset.travel) }));
  const state = { open: 0, slide: 0, turn: 0, build: 0, pulse: -1 };
  let view: View = { ...SHOTS[0] }, goal: View = { ...SHOTS[0] };
  let gl: WebGL2RenderingContext | null = null, model: ReturnType<typeof load> | null = null;
  let step = -1, seen = false, raf = 0, last = 0, clock = 0, spin = 0, dragAz = 0, dragEl = 0;
  let drag: { x: number; y: number; az: number; el: number } | null = null;

  // Where each beam meets the baby, so the echo starts at the right depth.
  const hits = new Float32Array(BEAMS); let traced = '';
  function trace(c: number, sn: number, off: number) {
    const key = [c, sn, off].map(v => v.toFixed(2)).join();
    if (key === traced || !model) return;
    traced = key;
    for (let i = 0; i < BEAMS; i++) {
      const t = (i / (BEAMS - 1) * 2 - 1) * ARC; hits[i] = 176;
      for (let r = R0; r < R1; r += 1.5) {
        const a = Math.sin(t) * r;
        if (model.distance(c * a - sn * off, sn * a + c * off, TOP - Math.cos(t) * r) < 0) { hits[i] = r; break; }
      }
    }
  }

  function draw(gl: WebGL2RenderingContext, { parts, solid, fan, fanVao, fanCount }: ReturnType<typeof load>) {
    const W = canvas.clientWidth, H = canvas.clientHeight, small = W < 700;
    if (!W || !H) return;
    const dpr = Math.min(devicePixelRatio || 1, small ? 1.6 : 1.75), pw = Math.round(W * dpr), ph = Math.round(H * dpr);
    if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
    const aspect = W / H, dist = view.d * Math.max(1, view.w / aspect), az = view.az + dragAz + spin, el = clamp(view.el + dragEl, -.35, 1.2);
    const target: Vec = [view.x, 0, view.z];
    const eye: Vec = [target[0] + Math.sin(az) * Math.cos(el) * dist, -Math.cos(az) * Math.cos(el) * dist, target[2] + Math.sin(el) * dist];
    const lens = perspective(aspect); lens[8] = small ? view.mx : view.sx; lens[9] = small ? -view.my : 0;
    const V = multiply(lens, lookAt(eye, target));
    const angle = state.turn * Math.PI / 2, c = Math.cos(angle), sn = Math.sin(angle), off = state.slide;
    const probe = new Float32Array([c, sn, 0, 0, -sn, c, 0, 0, 0, 0, 1, 0, -sn * off, c * off, TOP - 60, 1]);
    const plane = step === 3 ? [sn, -c, 0, -off] : [-sn, c, 0, off];

    gl.viewport(0, 0, pw, ph); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    const u = solid.at; gl.useProgram(solid.program); gl.uniformMatrix4fv(u.V, false, V); gl.uniform3fv(u.eye, eye); gl.uniform1i(u.F, 0); gl.uniform1f(u.S, 1 / 50);
    const put = (name: string, color: Vec, o: Paint = {}) => {
      const part = parts[name], baby = name === 'baby';
      if (!baby) probe[14] = TOP - 60 + (o.travel ?? 0) + view.lift;
      gl.uniformMatrix4fv(u.M, false, baby ? IDENTITY : probe); gl.uniform3fv(u.C, color); gl.uniform1f(u.a, o.alpha ?? 1);
      gl.uniform1f(u.glow, o.glow ?? 0); gl.uniform1f(u.skin, baby ? 1 : 0); gl.uniform1f(u.gloss, o.gloss ?? .25); gl.uniform1f(u.ghost, o.ghost ? 1 : 0);
      gl.uniform4fv(u.P, o.cut ? plane : [0, 0, 0, 1000]); gl.bindVertexArray(part.vao); gl.drawElements(gl.TRIANGLES, part.count, part.type, 0);
    };
    const e = view.probe * ease(state.open), pulse = state.pulse > PULSE_END ? -1 : state.pulse;
    const sent = pulse < 0 ? 0 : Math.exp(-((pulse - R0) ** 2) / 90);
    const heard = pulse < 0 ? 0 : hits.reduce((sum, h) => sum + (h < 175 ? Math.exp(-((2 * h - pulse - R0) ** 2) / 60) : 0), 0) / 9;
    put('front', [.86, .9, .93], { gloss: .4 }); put('cable', [.2, .27, .35]); put('board', [.05, .34, .62], { gloss: .5 }); put('backing', [.3, .38, .46]);
    put('crystals', [.9, .62, .3], { travel: -13 * e, glow: clamp(sent + heard) }); put('matching', [.5, .78, .74], { travel: -25 * e }); put('lens', [.6, .76, .82], { travel: -38 * e, gloss: .6 });
    if (e < .02) put('back', [.86, .9, .93], { gloss: .4 });
    if (view.baby > .02) put('baby', [1, .7, .5], { cut: view.cut > .5 });

    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const f = fan.at;
    if (view.fan > .02) {
      trace(c, sn, off); gl.useProgram(fan.program); gl.uniformMatrix4fv(f.V, false, V); gl.uniform4f(f.T, c, sn, off, 0); gl.uniform1i(f.F, 0);
      gl.uniform1f(f.now, clock); gl.uniform1f(f.pulse, pulse); gl.uniform1fv(f.hit, hits); gl.uniform1f(f.a, view.fan); gl.uniform1f(f.flat_, 0); gl.uniform4f(f.box, 0, 0, 1, 1);
      gl.bindVertexArray(fanVao); gl.drawArrays(gl.TRIANGLES, 0, fanCount); gl.useProgram(solid.program);
    }
    gl.depthMask(false);
    if (view.ghost > .02 && view.cut > .5) put('baby', [1, .75, .6], { alpha: view.ghost, ghost: true, cut: true });
    if (e >= .02) put('back', [.86, .93, .98], { alpha: 1 - .5 * e, ghost: true });
    gl.depthMask(true);

    // Monitor: the same slice, seen flat.
    if (step === 1 || step === 2) {
      const b = monitor.getBoundingClientRect(), r = canvas.getBoundingClientRect(), w = b.width * dpr, h = b.height * dpr, k = Math.min(w / 186, h / 128) * .94;
      const x = (b.left - r.left) * dpr, y = (r.bottom - b.bottom) * dpr;
      gl.viewport(x, y, w, h); gl.enable(gl.SCISSOR_TEST); gl.scissor(x, y, w, h); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.disable(gl.SCISSOR_TEST); gl.disable(gl.DEPTH_TEST);
      gl.useProgram(fan.program); gl.uniform4f(f.box, 0, 0, 186 * k / w, 128 * k / h); gl.uniform1f(f.flat_, 1); gl.uniform1f(f.a, 1); gl.bindVertexArray(fanVao); gl.drawArrays(gl.TRIANGLES, 0, fanCount);
    }
    const labelled = step === 0 && e > .55;
    for (const { node, x, z, travel } of tags) {
      const pz = TOP - 60 + z + travel * e, [cx, cy, cw] = [0, 1, 3].map(i => V[i] * x + V[8 + i] * pz + V[12 + i]);
      node.style.transform = `translate(${((cx / cw + 1) / 2 * W).toFixed(1)}px,${((1 - cy / cw) / 2 * H).toFixed(1)}px)`;
      node.style.opacity = labelled ? '1' : '0';
    }
  }

  function tick(now: number) {
    raf = 0;
    if (!gl || !model) return;
    const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    if (!still.matches) clock += dt;
    let moving = false;
    for (const k of Object.keys(goal) as (keyof View)[]) {
      const d = goal[k] - view[k];
      if (k === 'cut' || still.matches || Math.abs(d) < .002) view[k] = goal[k];
      else { view[k] += d * (1 - Math.exp(-dt * 5)); moving = true; }
    }
    if (!still.matches) {
      if (step === 1) { state.pulse += dt * 62; if (state.pulse > PULSE_END + PULSE_REST) state.pulse = R0; moving = true; }
      if (step === 2) moving = true; // the heart keeps beating
      if (step === 3 && state.build >= 1) { if (!drag) spin += dt * .16 * Math.cos(clock * .35); moving = true; }
    }
    draw(gl, model);
    if (moving) kick();
  }
  function kick() { if (model && seen && !raf && !signal.aborted) raf = requestAnimationFrame(tick); }

  const inputs = Object.fromEntries([...host.querySelectorAll<HTMLInputElement>('input[data-part]')].map(input => [input.dataset.part!, input]));
  /** Moves one part of the model, from the scroll or from its slider. */
  function set(part: 'open' | 'slide' | 'turn' | 'build', value: number) {
    if (part === 'build') { state.build = value; state.slide = -34 + 68 * value; state.turn = 0; goal = { ...(value >= 1 ? BUILT : SHOTS[3]) }; if (value < 1) spin = 0; }
    else state[part] = value;
    kick();
  }
  function setAndShow(part: Parameters<typeof set>[0], value: number) {
    set(part, value);
    const input = inputs[part]; if (input) input.value = String(value);
  }
  for (const [part, input] of Object.entries(inputs)) input.addEventListener('input', () => set(part as Parameters<typeof set>[0], Number(input.value)), { signal });

  function enter(i: number) {
    step = i; dragAz = dragEl = spin = 0; goal = { ...SHOTS[i] };
    state.pulse = i === 1 && !still.matches ? R0 : -1;
    if (i === 1) { state.slide = 0; state.turn = 0; }
    tabs.forEach((t, n) => { t.setAttribute('aria-selected', String(n === i)); t.tabIndex = n === i ? 0 : -1; });
    panels.forEach((p, n) => p.classList.toggle('on', n === i));
    morph(word, tabs[i].dataset.word!); host.dataset.step = String(i);
    kick();
  }
  // Each step takes a quarter of the scroll; `f` runs from 0 to 1 inside it.
  pinned(host, p => {
    const x = p * tabs.length, i = Math.min(tabs.length - 1, Math.floor(x)), f = x - i;
    if (i !== step) enter(i);
    tabs.forEach((t, n) => t.style.setProperty('--f', clamp(x - n).toFixed(3)));
    if (i === 0) setAndShow('open', still.matches ? 1 : clamp((f - .08) / .5));
    if (i === 2) { setAndShow('slide', 13 * Math.sin(clamp(f / .58) * Math.PI * 2)); setAndShow('turn', ease(clamp((f - .62) / .3))); }
    if (i === 3) setAndShow('build', still.matches ? 1 : clamp((f - .04) / .58));
  });
  const REST = [.75, .4, .16, .8]; // where a tab leaves each step
  const goTo = (i: number) => {
    const top = host.getBoundingClientRect().top + scrollY, room = host.offsetHeight - innerHeight;
    scrollTo({ top: top + room * (i + REST[i]) / tabs.length, behavior: still.matches ? 'auto' : 'smooth' });
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => goTo(i), { signal });
    tab.addEventListener('keydown', e => {
      const d = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[e.key];
      if (!d) return;
      const next = (i + d + tabs.length) % tabs.length;
      e.preventDefault(); tabs[next].focus({ preventScroll: true }); goTo(next);
    }, { signal });
  });

  canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, az: dragAz, el: dragEl }; canvas.setPointerCapture(e.pointerId); }, { signal });
  canvas.addEventListener('pointermove', e => {
    if (!drag) return;
    dragAz = drag.az - (e.clientX - drag.x) * .008;
    if (e.pointerType !== 'touch') dragEl = drag.el + (e.clientY - drag.y) * .006;
    if (step === 1 || step === 2) dragAz = clamp(dragAz, -.9, .8);
    kick();
  }, { signal });
  for (const type of ['pointerup', 'pointercancel']) canvas.addEventListener(type, () => { drag = null; }, { signal });
  addEventListener('resize', kick, { signal });

  // The model is downloaded only when the lesson is near. Without WebGL2 a still image takes its place.
  const fail = () => { model = null; host.classList.add('nogl'); };
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); fail(); }, { signal });
  const near = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting) return;
    near.disconnect();
    gl = canvas.getContext('webgl2', { antialias: true, premultipliedAlpha: true, alpha: true });
    if (!gl) return fail();
    try {
      const response = await fetch(modelUrl, { signal });
      if (!response.ok) throw new Error(`Model answered ${response.status}`);
      model = load(gl, await response.arrayBuffer());
      host.classList.add('ready'); kick();
    } catch (error) {
      if (signal.aborted) return;
      console.error(error); fail();
    }
  }, { rootMargin: '900px' });
  near.observe(host);
  const visible = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; kick(); }, { rootMargin: '60px' });
  visible.observe(canvas);
  signal.addEventListener('abort', () => { near.disconnect(); visible.disconnect(); cancelAnimationFrame(raf); });
}
