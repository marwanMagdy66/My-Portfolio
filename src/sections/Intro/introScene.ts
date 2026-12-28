import {
  BoxGeometry, InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, PerspectiveCamera,
  PlaneGeometry, Scene, ShaderMaterial, WebGLRenderer,
} from 'three'

const LETTER_M = [
  'XX...XX',
  'XXX.XXX',
  'XXXXXXX',
  'XX.X.XX',
  'XX.X.XX',
  'XX...XX',
  'XX...XX',
  'XX...XX',
  'XX...XX',
]
const LETTERS = [LETTER_M, LETTER_M]
const LETTER_GAP = 2
const CUBES_PER_PIXEL = 2
const FLIGHT = 1.1
const HOLD_UNTIL = 3.9

const vertexShader = /* glsl */ `
  attribute float aShade;
  varying vec3 vNormal2;
  varying vec3 vWorld;
  varying float vShade;
  void main() {
    vShade = aShade;
    vNormal2 = normal;
    vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }`

const glow = /* glsl */ `
  float glowAt(vec2 p) { return exp(-dot(p * vec2(0.034, 0.06), p * vec2(0.034, 0.06)) * 3.0); }`

const wallFragment = /* glsl */ `
  varying vec3 vNormal2; varying vec3 vWorld; varying float vShade;
  ${glow}
  void main() {
    float g = glowAt(vWorld.xy);
    vec3 front = mix(vec3(0.165, 0.16, 0.185), vec3(0.30, 0.225, 0.63), g) * (0.9 + vShade * 0.16);
    vec3 side = mix(vec3(0.05), vec3(0.13, 0.08, 0.36), g);
    gl_FragColor = vec4(mix(side, front, step(0.5, vNormal2.z)), 1.0);
  }`

const letterFragment = /* glsl */ `
  varying vec3 vNormal2; varying vec3 vWorld; varying float vShade;
  void main() {
    vec3 front = vec3(0.93, 0.925, 0.955) * (0.89 + vShade * 0.11);
    vec3 side = mix(vec3(0.17, 0.10, 0.46), vec3(0.32, 0.20, 0.86), abs(vNormal2.x));
    gl_FragColor = vec4(mix(side, front, step(0.5, vNormal2.z)), 1.0);
  }`

const backFragment = /* glsl */ `
  varying vec3 vWorld;
  ${glow}
  void main() { gl_FragColor = vec4(mix(vec3(0.015, 0.012, 0.03), vec3(0.25, 0.17, 0.62), glowAt(vWorld.xy)), 1.0); }`

const backVertex = /* glsl */ `
  varying vec3 vWorld;
  void main() { vWorld = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0); }`

function letterCells() {
  const cells: [number, number][] = []
  let offset = 0
  for (const rows of LETTERS) {
    rows.forEach((row, r) =>
      [...row].forEach((pixel, c) => {
        if (pixel !== 'X') return
        for (let i = 0; i < CUBES_PER_PIXEL; i++)
          for (let j = 0; j < CUBES_PER_PIXEL; j++)
            cells.push([(offset + c) * CUBES_PER_PIXEL + i, r * CUBES_PER_PIXEL + j])
      }),
    )
    offset += rows[0].length + LETTER_GAP
  }
  const width = (offset - LETTER_GAP) * CUBES_PER_PIXEL
  const height = LETTERS[0].length * CUBES_PER_PIXEL
  return {
    width,
    cells: cells.map(([x, y]) => [x - width / 2, height / 2 - 1 - y] as [number, number]),
  }
}

/** Plays the opening once, calls `onEnd`, and returns a cleanup function. */
export function playIntro(canvas: HTMLCanvasElement, onEnd: () => void) {
  const renderer = new WebGLRenderer({ canvas, antialias: true })
  // Shaders above already output display colours.
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  const scene = new Scene()
  const camera = new PerspectiveCamera(34, 1, 0.5, 400)
  const { cells, width } = letterCells()
  const holes = new Set(cells.map(([x, y]) => `${x},${y}`))
  const matrix = new Matrix4()

  const cube = (count: number, fragmentShader: string, size: number) => {
    const geometry = new BoxGeometry(size, size, 1)
    geometry.setAttribute(
      'aShade',
      new InstancedBufferAttribute(Float32Array.from({ length: count }, Math.random), 1),
    )
    const mesh = new InstancedMesh(geometry, new ShaderMaterial({ vertexShader, fragmentShader }), count)
    mesh.frustumCulled = false
    scene.add(mesh)
    return mesh
  }

  // Dark wall, with the initials left out of it.
  const wallCells: [number, number][] = []
  for (let x = -60; x < 60; x++)
    for (let y = -48; y < 48; y++) if (!holes.has(`${x},${y}`)) wallCells.push([x, y])
  const wall = cube(wallCells.length, wallFragment, 0.95)
  wallCells.forEach(([x, y], i) => wall.setMatrixAt(i, matrix.makeTranslation(x + 0.5, y + 0.5, -Math.random() * 0.12)))

  const back = new Mesh(
    new PlaneGeometry(200, 200),
    new ShaderMaterial({ vertexShader: backVertex, fragmentShader: backFragment }),
  )
  back.position.z = -0.8
  scene.add(back)

  // White cubes start behind the camera and land in the gaps, left to right.
  const letters = cube(cells.length, letterFragment, 0.9)
  const flights = cells.map(([x, y]) => ({
    x: x + 0.5,
    y: y + 0.5,
    delay: 0.45 + ((x + width / 2) / width) * 0.95 + Math.random() * 0.4,
    dx: 6 + Math.random() * 16,
    dy: (Math.random() - 0.5) * 14 + y * 0.35,
  }))

  let distance = 100
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    const spanX = width / (camera.aspect > 1 ? 0.6 : 0.82)
    distance = spanX / camera.aspect / (2 * Math.tan((camera.fov * Math.PI) / 360))
    camera.updateProjectionMatrix()
  }
  resize()
  window.addEventListener('resize', resize)

  let frame = 0
  let ended = false
  const start = performance.now()
  const draw = (now: number) => {
    const t = (now - start) / 1000
    const settle = 1 - Math.pow(1 - Math.min(1, t / 1.6), 3)
    const z = distance * (0.74 + 0.26 * settle)
    camera.position.set(z * 0.1, -z * 0.1, z)
    camera.lookAt(0, 0, 0)

    flights.forEach((f, i) => {
      const p = Math.min(1, Math.max(0, (t - f.delay) / FLIGHT))
      const away = Math.pow(1 - p, 3)
      matrix.makeTranslation(f.x + f.dx * away, f.y + f.dy * away, 0.75 + away * (distance + 8))
      letters.setMatrixAt(i, matrix)
    })
    letters.instanceMatrix.needsUpdate = true
    renderer.render(scene, camera)

    if (t > HOLD_UNTIL && !ended) {
      ended = true
      onEnd()
    }
    frame = requestAnimationFrame(draw)
  }
  frame = requestAnimationFrame(draw)

  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('resize', resize)
    for (const mesh of [wall, letters, back]) {
      mesh.geometry.dispose()
      ;(mesh.material as ShaderMaterial).dispose()
    }
    renderer.dispose()
  }
}
