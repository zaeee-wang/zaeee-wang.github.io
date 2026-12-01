import { useEffect, useRef, useState } from 'react'
import type * as T from 'three'

// Liquid-chrome DNA helix. Transparent canvas, so it sits on either theme's paper.
// Drag to turn it (with inertia and an elastic return); hovering a base pair lights it in the accent.

const R = 1.15
const PITCH = 4.8
const LEN = 34
const PHASE = Math.PI * 0.78
const K = (Math.PI * 2) / PITCH

type Theme = 'light' | 'dark'
const ACCENT: Record<Theme, number> = { light: 0x3a3ec9, dark: 0xa0a6ff }

function rng(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// soft stretched blobs: used as bump + roughness so the chrome reads as poured metal, not a plastic tube
function blobCanvas(rand: () => number) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 128
  const g = c.getContext('2d')!
  g.fillStyle = '#7a7a7a'
  g.fillRect(0, 0, c.width, c.height)
  g.filter = 'blur(7px)'
  for (let i = 0; i < 240; i++) {
    const v = Math.floor(60 + rand() * 150)
    g.fillStyle = `rgb(${v},${v},${v})`
    g.beginPath()
    g.ellipse(rand() * 512, rand() * 128, 8 + rand() * 34, 3 + rand() * 12, rand() * Math.PI, 0, Math.PI * 2)
    g.fill()
  }
  return c
}

type Handle = { dispose(): void; setTheme(t: Theme): void }

async function mount(canvas: HTMLCanvasElement, theme: Theme, reduced: boolean): Promise<Handle> {
  const THREE = await import('three')
  const rand = rng(7)
  const small = Math.min(window.innerWidth, window.innerHeight) < 700

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75))
  renderer.setClearColor(0x000000, 0)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80)
  const disposables: { dispose(): void }[] = [renderer]

  // studio environment: softboxes on black, baked once into a PMREM for the reflections
  const studio = new THREE.Scene()
  studio.background = new THREE.Color(0x080808)
  const panel = (w: number, h: number, x: number, y: number, z: number, level: number) => {
    const geo = new THREE.PlaneGeometry(w, h)
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color().setScalar(level), side: THREE.DoubleSide })
    const m = new THREE.Mesh(geo, mat)
    m.position.set(x, y, z)
    m.lookAt(0, 0, 0)
    studio.add(m)
    disposables.push(geo, mat)
  }
  panel(16, 2.4, 0, 7, 3, 4) // overhead strip
  panel(1.8, 12, -7, 1, 4, 2.6) // key strip, left
  panel(1.2, 12, 7, -1, 2, 1.5) // rim strip, right
  panel(18, 18, 0, -9, 0, 0.22) // floor bounce
  panel(7, 7, 0, 1, -9, 0.7) // back fill
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envRT = pmrem.fromScene(studio, 0.03)
  scene.environment = envRT.texture
  pmrem.dispose()
  disposables.push(envRT)

  const key = new THREE.DirectionalLight(0xffffff, 1.4)
  key.position.set(-3, 5, 6)
  scene.add(key)

  const blob = new THREE.CanvasTexture(blobCanvas(rand))
  blob.wrapS = blob.wrapT = THREE.RepeatWrapping
  blob.repeat.set(12, 1)
  const blobRung = blob.clone()
  blobRung.repeat.set(1, 2)
  blobRung.needsUpdate = true
  disposables.push(blob, blobRung)

  const chrome = (map: T.Texture) =>
    new THREE.MeshPhysicalMaterial({
      color: 0xe2e2e8,
      metalness: 1,
      roughness: 0.34,
      roughnessMap: map,
      bumpMap: map,
      bumpScale: 0.7,
      clearcoat: 0.6,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.2,
    })

  const rig = new THREE.Group() // layout attitude per breakpoint
  const tilt = new THREE.Group() // drag + pointer parallax
  const spin = new THREE.Group() // roll about the helix axis
  rig.add(tilt)
  tilt.add(spin)
  scene.add(rig)

  const point = (x: number, phase: number, r = R) =>
    new THREE.Vector3(x, r * Math.cos(x * K + phase), r * Math.sin(x * K + phase))
  const strand = (phase: number) =>
    new THREE.CatmullRomCurve3(Array.from({ length: 321 }, (_, i) => point(-LEN / 2 + (LEN * i) / 320, phase)))

  const strandMat = chrome(blob)
  disposables.push(strandMat)
  for (const phase of [0, PHASE]) {
    const geo = new THREE.TubeGeometry(strand(phase), small ? 700 : 1100, 0.14, small ? 16 : 24, false)
    spin.add(new THREE.Mesh(geo, strandMat))
    disposables.push(geo)
  }

  // base pairs: spindles that swell toward one end, like poured drops between the backbones
  const profile: T.Vector2[] = []
  for (let i = 0; i <= 24; i++) {
    const t = i / 24
    profile.push(new THREE.Vector2(0.03 + 0.065 * Math.pow(Math.sin(Math.PI * t), 0.8) * (0.55 + 0.9 * t), t))
  }
  const rungGeo = new THREE.LatheGeometry(profile, small ? 14 : 20)
  const rungMat = chrome(blobRung)
  const step = PITCH / 10
  const count = Math.floor(LEN / step) - 1
  const rungs = new THREE.InstancedMesh(rungGeo, rungMat, count)
  const up = new THREE.Vector3(0, 1, 0)
  const m4 = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const white = new THREE.Color(1, 1, 1)
  for (let i = 0; i < count; i++) {
    const x = -LEN / 2 + step * (i + 1)
    const flip = rand() > 0.5
    const a = point(x, flip ? PHASE : 0, R - 0.06)
    const b = point(x, flip ? 0 : PHASE, R - 0.06)
    const dir = b.clone().sub(a)
    const w = 0.85 + rand() * 0.35
    q.setFromUnitVectors(up, dir.clone().normalize())
    m4.compose(a, q, new THREE.Vector3(w, dir.length(), w))
    rungs.setMatrixAt(i, m4)
    rungs.setColorAt(i, white)
  }
  spin.add(rungs)
  disposables.push(rungGeo, rungMat)

  const accent = new THREE.Color(ACCENT[theme])
  let needsRender = true

  // ---- layout per canvas shape
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    const tall = h > window.innerHeight * 0.7
    if (tall && camera.aspect > 1.1) {
      // desktop hero: helix runs diagonally through the right two thirds, its near end on the right
      camera.position.set(0, 0, 12.5)
      rig.position.set(2.7, -0.95, 0)
      rig.rotation.set(0.05, -0.45, 0.32)
    } else if (tall) {
      // tall tablet hero
      camera.position.set(0, 0, 13 + (1 - Math.min(camera.aspect, 1)) * 10)
      rig.position.set(0.4, -2.2, 0)
      rig.rotation.set(0.05, -0.35, 0.4)
    } else {
      // mobile band
      camera.position.set(0, 0, camera.aspect < 1 ? 13 + (1 - camera.aspect) * 9 : 11)
      rig.position.set(0, 0, 0)
      rig.rotation.set(0.05, -0.32, 0.14)
    }
    camera.updateProjectionMatrix()
    needsRender = true
  }

  // ---- interaction
  const ndc = new THREE.Vector2(9, 9)
  const ray = new THREE.Raycaster()
  const heat = new Float32Array(count)
  const s = {
    dragging: false,
    hovering: false,
    lastX: 0,
    lastY: 0,
    yaw: 0,
    pitch: 0,
    spinVel: reduced ? 0 : 3.2, // entrance: spins in fast, settles to the idle turn
    idle: reduced ? 0 : 0.2,
  }
  const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
  const onDown = (e: PointerEvent) => {
    s.dragging = true
    s.lastX = e.clientX
    s.lastY = e.clientY
    canvas.setPointerCapture(e.pointerId)
    canvas.classList.add('is-grabbing')
  }
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect()
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
    s.hovering = e.pointerType === 'mouse'
    if (!s.dragging) return
    const dx = e.clientX - s.lastX
    const dy = e.clientY - s.lastY
    s.lastX = e.clientX
    s.lastY = e.clientY
    s.yaw = clamp(s.yaw + dx * 0.005, -1.2, 1.2)
    s.pitch = clamp(s.pitch + dy * 0.004, -0.7, 0.7)
    s.spinVel = clamp(s.spinVel + (dx + dy) * 0.012, -9, 9)
    needsRender = true
  }
  const onUp = (e: PointerEvent) => {
    s.dragging = false
    if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId)
    canvas.classList.remove('is-grabbing')
  }
  const onLeave = () => {
    s.hovering = false
    ndc.set(9, 9)
  }
  canvas.addEventListener('pointerdown', onDown)
  canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerup', onUp)
  canvas.addEventListener('pointercancel', onUp)
  canvas.addEventListener('pointerleave', onLeave)

  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  resize()

  let raf = 0
  let running = false
  let last = performance.now()
  let first = true
  const tmp = new THREE.Color()
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick)
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now

    // roll with momentum, decaying to the idle turn
    spin.rotation.x += s.spinVel * dt
    s.spinVel += (s.idle - s.spinVel) * (s.dragging ? 0.02 : 0.035)

    // elastic return of the dragged attitude; gentle parallax while hovering
    if (!s.dragging) {
      s.yaw *= 0.96
      s.pitch *= 0.96
    }
    const px = s.hovering && !s.dragging ? ndc.x * 0.07 : 0
    const py = s.hovering && !s.dragging ? -ndc.y * 0.05 : 0
    const dy = s.yaw + px - tilt.rotation.y
    const dx = s.pitch + py - tilt.rotation.x
    tilt.rotation.y += dy * 0.12
    tilt.rotation.x += dx * 0.12

    // hover: light the base pair under the pointer and its neighbours
    if (s.hovering && !s.dragging) {
      ray.setFromCamera(ndc, camera)
      const hit = ray.intersectObject(rungs, false)[0]
      if (hit?.instanceId !== undefined) {
        for (let k = -1; k <= 1; k++) {
          const j = hit.instanceId + k
          if (j >= 0 && j < count) heat[j] = Math.max(heat[j], k === 0 ? 1 : 0.55)
        }
      }
    }
    let hot = false
    for (let i = 0; i < count; i++) {
      if (heat[i] < 0.002) continue
      hot = true
      heat[i] *= 0.95
      rungs.setColorAt(i, tmp.copy(white).lerp(accent, heat[i]))
    }
    if (hot && rungs.instanceColor) rungs.instanceColor.needsUpdate = true

    const moving =
      needsRender || hot || s.dragging || Math.abs(s.spinVel) > 1e-3 || Math.abs(dx) > 1e-4 || Math.abs(dy) > 1e-4
    if (moving) {
      renderer.render(scene, camera)
      needsRender = false
      if (first) {
        first = false
        canvas.classList.add('is-ready')
      }
    }
  }
  const play = (on: boolean) => {
    if (on === running) return
    running = on
    if (on) {
      last = performance.now()
      raf = requestAnimationFrame(tick)
    } else cancelAnimationFrame(raf)
  }
  const io = new IntersectionObserver(([entry]) => play(entry.isIntersecting))
  io.observe(canvas)

  return {
    setTheme(t) {
      accent.set(ACCENT[t])
    },
    dispose() {
      play(false)
      io.disconnect()
      ro.disconnect()
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      canvas.removeEventListener('pointerleave', onLeave)
      disposables.forEach((d) => d.dispose())
    },
  }
}

export default function Helix({ className = '', theme }: { className?: string; theme: Theme }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const handle = useRef<Handle | null>(null)
  const themeRef = useRef(theme)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    themeRef.current = theme
    handle.current?.setTheme(theme)
  }, [theme])

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    let cancelled = false
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    mount(canvas, themeRef.current, reduced)
      .then((h) => (cancelled ? h.dispose() : (handle.current = h)))
      .catch(() => setFailed(true)) // no WebGL: the typographic hero stands alone
    return () => {
      cancelled = true
      handle.current?.dispose()
      handle.current = null
    }
  }, [])

  if (failed) return null
  return <canvas ref={ref} aria-hidden="true" className={`helix ${className}`} />
}
