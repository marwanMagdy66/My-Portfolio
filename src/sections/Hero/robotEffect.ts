const VERTEX = `
attribute vec2 p; varying vec2 uv;
void main() { uv = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`

const FRAGMENT = `
precision highp float;
varying vec2 uv;
uniform sampler2D drawing; uniform vec2 size; uniform float time, radius, ring;
uniform sampler2D photo;
float bodyAlpha(vec2 at) { return texture2D(photo, at).a; }

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}
float fbm(vec2 p) { return noise(p) * .55 + noise(p * 2.1) * .3 + noise(p * 4.3) * .15; }

float luma(vec2 at) { return dot(texture2D(photo, at).rgb, vec3(.3, .59, .11)); }

void main() {
  float aspect = size.x / size.y;
  vec2 q = vec2(uv.x * aspect, uv.y);
  vec2 eye = vec2(.36 * aspect, .268);

  float d = distance(q, eye) + (fbm(q * 9. + time * .9) - .5) * .05;
  float inside = smoothstep(radius, radius - .012, d) * step(.001, radius);

  // Short horizontal glitches, a few times a second.
  float row = floor(uv.y * 170.), beat = floor(time * 9.);
  float glitch = step(.97, hash(vec2(row, beat)));
  vec2 at = uv + vec2(glitch * .012, 0.);

  // Engraving: the photo's light split into a few flat steel tones, then hatched.
  vec2 px = 1. / size;
  float l = (luma(at) * 2. + luma(at + px * vec2(2., 0.)) + luma(at - px * vec2(2., 0.)) + luma(at + px * vec2(0., 2.)) + luma(at - px * vec2(0., 2.))) / 6.;
  float fold = .92 * smoothstep(.2, .82, l) + .5 * exp(-pow((l - .15) / .045, 2.)); // Bright skin, silver stubble, dark hair.
  fold *= mix(1., .62, smoothstep(.06, .24, q.x - eye.x)); // The far side falls into shadow.
  fold = clamp(fold, 0., 1.);
  float steps = fold * 6.;
  float tone = (floor(steps) + smoothstep(.25, .75, fract(steps))) / 6.;
  float ink = abs(luma(at + px * vec2(1.5, 0.)) - luma(at - px * vec2(1.5, 0.))) + abs(luma(at + px * vec2(0., 1.5)) - luma(at - px * vec2(0., 1.5)));
  vec3 col = mix(vec3(.12, .13, .23), vec3(.40, .43, .56), smoothstep(0., .5, tone));
  col = mix(col, vec3(.80, .83, .93), smoothstep(.45, 1., tone));
  float hatch = smoothstep(.25, .6, abs(fract((q.x * .5 + q.y) * 190.) - .5) * 2.);
  col *= mix(.72, 1., mix(hatch, 1., smoothstep(.35, .8, tone)));
  col += smoothstep(.1, .45, ink) * vec3(.22, .24, .3);

  // Drawn cracks and the lit eye on top.
  vec4 lines = texture2D(drawing, at);
  float lit = lines.a * smoothstep(.12, .45, lines.b - lines.r);
  col = mix(col, lines.rgb, lines.a);
  col += lit * vec3(.05, .35, .5) * (.3 + .35 * sin(time * 3.)) + glitch * vec3(.1, .3, .4);

  // Electric edge.
  float bolt = fbm(q * 22. + vec2(time * 2.4, -time * 1.7)) - .5;
  float rim = abs(d - radius + bolt * .03);
  float core = smoothstep(.011, .0, rim) * ring;
  float halo = exp(-rim * 46.) * ring;

  float a = inside * bodyAlpha(uv);
  vec3 light = vec3(.25, .74, 1.) * halo * .85 + vec3(1.) * core;
  float la = clamp(max(halo * .75, core), 0., 1.) * bodyAlpha(uv);
  gl_FragColor = vec4(col * a * (1. - core) + light * bodyAlpha(uv), max(a, la));
}`

/** Measured from the lit eye: stops short of the far cheek, so skin still shows. */
const MAX_RADIUS = 0.265

export interface RobotEffect {
  setActive: (active: boolean) => void
  dispose: () => void
}

export function createRobotEffect(canvas: HTMLCanvasElement, photo: HTMLImageElement, lines: HTMLImageElement): RobotEffect {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true })
  if (!gl) throw new Error('WebGL is not available')
  canvas.width = photo.naturalWidth
  canvas.height = photo.naturalHeight
  gl.viewport(0, 0, canvas.width, canvas.height)

  const program = gl.createProgram()!
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? 'Shader error')
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  gl.useProgram(program)

  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'p')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

  const textures = [photo, lines].map((image, unit) => {
    const texture = gl.createTexture()
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    return texture
  })

  const uniform = (name: string) => gl.getUniformLocation(program, name)
  const uTime = uniform('time'), uRadius = uniform('radius'), uRing = uniform('ring')
  gl.uniform1i(uniform('photo'), 0)
  gl.uniform1i(uniform('drawing'), 1)
  gl.uniform2f(uniform('size'), canvas.width, canvas.height)

  let active = false
  let radius = 0
  let ring = 0
  let frame = 0
  let last = 0

  const draw = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    // Opens steadily; on leaving, the electric rim dies first, then it closes.
    ring += ((active ? 1 : 0) - ring) * Math.min(1, dt * 7)
    if (active) radius += (MAX_RADIUS - radius) * Math.min(1, dt * 2.6)
    else if (ring < 0.25) radius = Math.max(0, radius - dt * 0.9)

    gl.uniform1f(uTime, now / 1000)
    gl.uniform1f(uRadius, radius)
    gl.uniform1f(uRing, ring)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    const idle = !active && radius === 0
    if (!idle) gl.drawArrays(gl.TRIANGLES, 0, 3)
    frame = idle ? 0 : requestAnimationFrame(draw)
  }

  return {
    setActive(next) {
      active = next
      if (!frame) {
        last = performance.now()
        frame = requestAnimationFrame(draw)
      }
    },
    dispose() {
      cancelAnimationFrame(frame)
      textures.forEach((texture) => gl.deleteTexture(texture))
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    },
  }
}
