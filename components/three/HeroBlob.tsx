'use client'

import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

// ============================================================
// Hằng số & hình học logo (tính một lần ở module scope, KHÔNG
// tạo lại mỗi frame như trước).
// ============================================================

// Kích thước backing canvas (giảm từ 512² để giảm công blur + upload)
const LOGO_SIZE = 256
const SCREEN_W = 512
const SCREEN_H = 348

// Tần suất redraw logo texture. 30 FPS là đủ cho glow pulse + viền chạy.
const LOGO_INTERVAL = 1 / 30

// Toạ độ logo trong không gian logic 512×512 (ctx được scale xuống 0.5)
const LOGO_OUTER: ReadonlyArray<readonly [number, number]> = [
  [72, 132],
  [204, 132],
  [256, 188],
  [308, 132],
  [440, 132],
  [256, 388],
]
const LOGO_INNER: ReadonlyArray<readonly [number, number]> = [
  [84, 142],
  [208, 142],
  [256, 194],
  [304, 142],
  [428, 142],
  [256, 376],
]
// Tổng chu vi logo — dùng cho dash chạy quanh viền. Tính một lần.
const LOGO_TOTAL = LOGO_OUTER.reduce((sum, a, i) => {
  const b = LOGO_OUTER[(i + 1) % LOGO_OUTER.length]
  return sum + Math.hypot(b[0] - a[0], b[1] - a[1])
}, 0)

// Vẽ logo lên ctx. Chỉ gọi khi thực sự cần redraw (throttle 30 FPS).
function drawLogo(ctx: CanvasRenderingContext2D, texture: THREE.CanvasTexture, t: number) {
  ctx.clearRect(0, 0, 512, 512)

  // Glow động
  const glow = 18 + Math.sin(t * 2) * 8
  ctx.shadowColor = 'rgba(255,255,255,0.95)'
  ctx.shadowBlur = glow

  // ===== Logo to hơn =====
  // Fill ngoài
  ctx.fillStyle = '#f7fbff'
  ctx.beginPath()
  LOGO_OUTER.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)))
  ctx.closePath()
  ctx.fill()

  // Khoét giữa
  ctx.shadowBlur = 0
  ctx.fillStyle = '#070b12'
  ctx.beginPath()
  LOGO_INNER.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)))
  ctx.closePath()
  ctx.fill()

  // ===== Viền trắng chạy liên tục =====
  ctx.strokeStyle = '#ffffff'
  ctx.lineWidth = 20
  ctx.lineJoin = 'round'
  ctx.shadowBlur = glow
  ctx.shadowColor = 'rgba(255,255,255,0.9)'

  const dash = LOGO_TOTAL * 0.18
  const gap = LOGO_TOTAL * 0.82
  ctx.setLineDash([dash, gap])
  ctx.lineDashOffset = -t * 240

  ctx.beginPath()
  LOGO_OUTER.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)))
  ctx.closePath()
  ctx.stroke()

  // Viền mờ nền
  ctx.setLineDash([])
  ctx.shadowBlur = 6
  ctx.strokeStyle = 'rgba(255,255,255,0.28)'
  ctx.lineWidth = 2
  ctx.beginPath()
  LOGO_OUTER.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)))
  ctx.closePath()
  ctx.stroke()

  texture.needsUpdate = true
}

export interface HeroBlobProps {
  size?: number
}

function LaptopScene() {
  const groupRef = useRef<THREE.Group>(null)

  const [neonColor, setNeonColor] = useState('#2dd4bf')

  useEffect(() => {
    const update = () => {
      const c = getComputedStyle(document.documentElement).getPropertyValue('--neon').trim()
      if (c) setNeonColor(c)
    }
    update()
    const obs = new MutationObserver(update)
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => obs.disconnect()
  }, [])

  // 1. Tạo Canvas Texture chữ gradient kèm ảnh chân dung trên màn hình laptop.
  //    Giảm từ 1024×696 → 512×348; toàn bộ toạ độ vẽ được scale bằng ctx.scale(0.5).
  const screenTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = SCREEN_W
    canvas.height = SCREEN_H
    const ctx = canvas.getContext('2d')!

    // Vẽ trong không gian 1024×696, tự scale xuống 512×348.
    ctx.scale(SCREEN_W / 1024, SCREEN_H / 696)

    ctx.fillStyle = '#0b0b1e'
    ctx.fillRect(0, 0, 1024, 696)

    ctx.font = 'bold 64px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    ctx.textBaseline = 'top'

    ctx.fillStyle = '#2dd4bf'
    ctx.fillText('Hello,', 540, 170)
    ctx.fillText("I'm a", 540, 250)

    const gradient = ctx.createLinearGradient(540, 0, 1000, 0)
    gradient.addColorStop(0, '#00d2ff')
    gradient.addColorStop(0.5, '#9d4edd')
    gradient.addColorStop(1, '#ff007f')

    ctx.font = 'bold 80px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    ctx.fillStyle = gradient
    ctx.fillText('Developer', 540, 350)

    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace

    const img = new Image()
    img.onload = () => {
      ctx.drawImage(img, 20, 50, 500, 700)
      texture.needsUpdate = true
    }
    img.src = '/image/hoangdang.png'

    return texture
  }, [])

  // 1b. Logo chữ V trên mặt sau màn hình.
  //     Animation được gộp vào useFrame (throttle 30 FPS) — KHÔNG còn rAF riêng.
  const logo = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = LOGO_SIZE
    canvas.height = LOGO_SIZE
    const ctx = canvas.getContext('2d')!

    // Vẽ trong không gian 512×512, tự scale xuống 256×256.
    ctx.scale(LOGO_SIZE / 512, LOGO_SIZE / 512)

    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace

    const draw = (t: number) => drawLogo(ctx, texture, t)
    draw(0) // vẽ frame đầu ngay, tránh màn hình trống khi mount

    return { texture, draw }
  }, [])

  // Bộ tích luỹ để throttle redraw logo ~30 FPS
  const logoAccum = useRef(0)

  // 2. Định hình cấu trúc hình học và lưới phím (Keyboard Grid)
  const { screen, screenEdges, base, baseEdges, panel, keyboardLines, trackpadLines } = useMemo(() => {
    const w = 2.6
    const d = 1.9

    const screenGeo = new THREE.BoxGeometry(w, 1.8, 0.05)
    const baseGeo = new THREE.BoxGeometry(w, 0.04, d)
    const panelGeo = new THREE.PlaneGeometry(2.5, 1.7)

    // Tạo các đường hàng phím
    const kbPoints: THREE.Vector3[] = []
    const kbTop = -0.7
    const kbBottom = 0.2
    const kbLeft = -1.15
    const kbRight = 1.15
    const rows = 5
    const cols = 12

    for (let i = 0; i <= rows; i++) {
      const z = kbTop + (kbBottom - kbTop) * (i / rows)
      kbPoints.push(new THREE.Vector3(kbLeft, 0.021, z), new THREE.Vector3(kbRight, 0.021, z))
    }
    for (let i = 0; i <= cols; i++) {
      const x = kbLeft + (kbRight - kbLeft) * (i / cols)
      kbPoints.push(new THREE.Vector3(x, 0.021, kbTop), new THREE.Vector3(x, 0.021, kbBottom))
    }
    const kbGeo = new THREE.BufferGeometry().setFromPoints(kbPoints)

    // Tạo trackpad
    const tpLeft = -0.35
    const tpRight = 0.35
    const tpTop = 0.4
    const tpBottom = 0.8
    const tpPoints = [
      new THREE.Vector3(tpLeft, 0.021, tpTop), new THREE.Vector3(tpRight, 0.021, tpTop),
      new THREE.Vector3(tpRight, 0.021, tpTop), new THREE.Vector3(tpRight, 0.021, tpBottom),
      new THREE.Vector3(tpRight, 0.021, tpBottom), new THREE.Vector3(tpLeft, 0.021, tpBottom),
      new THREE.Vector3(tpLeft, 0.021, tpBottom), new THREE.Vector3(tpLeft, 0.021, tpTop)
    ]
    const tpGeo = new THREE.BufferGeometry().setFromPoints(tpPoints)

    return {
      screen: screenGeo,
      screenEdges: new THREE.EdgesGeometry(screenGeo),
      base: baseGeo,
      baseEdges: new THREE.EdgesGeometry(baseGeo),
      panel: panelGeo,
      keyboardLines: kbGeo,
      trackpadLines: tpGeo
    }
  }, [])

  // 3. MỘT render loop duy nhất: xoay laptop + redraw logo (30 FPS).
  //    Không còn requestAnimationFrame riêng cho logo.
  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime()

    // Tự động xoay chậm quanh trục Y + bob lên xuống
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.12
      groupRef.current.position.y = Math.sin(t * 0.4) * 0.04
    }

    // Redraw logo chỉ 30 lần/giây, và chỉ upload texture lên GPU khi thực sự vẽ
    logoAccum.current += delta
    if (logoAccum.current >= LOGO_INTERVAL) {
      logoAccum.current %= LOGO_INTERVAL
      logo.draw(t)
    }
  })

  return (
    // Đặt vị trí Y thấp xuống một chút (-0.35) để căn chiếc laptop nằm chính giữa tầm nhìn camera mới
    <group ref={groupRef} rotation={[0.25, -0.4, 0]} position={[0, -0.35, 0]}>
      {/* THÂN DƯỚI (BASE) */}
      <mesh geometry={base} position={[0, 0, 0]}>
        <meshBasicMaterial color="#070714" transparent opacity={0.3} />
      </mesh>
      <lineSegments geometry={baseEdges} position={[0, 0, 0]}>
        <lineBasicMaterial color={neonColor} transparent opacity={0.6} />
      </lineSegments>

      {/* Lưới bàn phím & Trackpad */}
      <lineSegments geometry={keyboardLines}>
        <lineBasicMaterial color={neonColor} transparent opacity={0.5} />
      </lineSegments>
      <lineSegments geometry={trackpadLines}>
        <lineBasicMaterial color={neonColor} transparent opacity={0.5} />
      </lineSegments>

      {/* CỤM MÀN HÌNH (SCREEN) */}
      <group position={[0, 0.02, -0.95]} rotation={[-0.22, 0, 0]}>
        <mesh geometry={screen} position={[0, 0.9, 0]}>
          <meshBasicMaterial color="#070714" transparent opacity={0.3} />
        </mesh>
        <lineSegments geometry={screenEdges} position={[0, 0.9, 0]}>
          <lineBasicMaterial color={neonColor} transparent opacity={0.6} />
        </lineSegments>
        <mesh geometry={panel} position={[0, 0.9, 0.026]}>
          <meshBasicMaterial map={screenTexture} />
        </mesh>
        <mesh
          position={[0, 0.9, -0.026]}
          rotation={[0, Math.PI, 0]}
        >
          <planeGeometry args={[0.55, 0.55]} />
          <meshBasicMaterial
            map={logo.texture}
            color={neonColor}
            transparent
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  )
}

export function HeroBlob({ size }: HeroBlobProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      threshold: 0.01,
    })
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      className={`relative aspect-square overflow-hidden ${size
        ? ''
        : 'mx-auto w-[min(82vw,340px)] sm:w-[min(64vw,460px)] md:w-[min(56vw,560px)] lg:mx-0 lg:w-[min(46vw,660px)] xl:w-[700px]'
        }`}
      style={size ? { width: size, height: size } : undefined}
    >
      <Canvas
        // - Nâng position.z lên 5.6 (lùi camera xa ra sau để mở rộng khoảng trống xung quanh vật thể).
        // - Nâng position.y lên 1.2 (nhìn từ trên xuống nhiều hơn giúp thấy rõ tổng quan phần bàn phím).
        // - Giảm fov xuống 32 để thu gọn góc ống kính, tránh làm mô hình bị biến dạng tiêu cự khi kéo xa.
        camera={{ position: [0, 1.2, 5.6], fov: 44 }}
        dpr={[1, 1.5]}
        frameloop={isVisible ? 'always' : 'never'}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
      >
        {/* Tất cả material là meshBasicMaterial/lineBasicMaterial nên không cần light */}

        <LaptopScene />

        <OrbitControls
          enableZoom={true}            // Cho phép người dùng cuộn phóng to/thu nhỏ nếu cần nhìn gần hơn
          enablePan={false}            // Khóa pan camera, giữ laptop ở giữa tâm
          enableDamping={false}        // Tắt damping — không cần vì không có animation quán tính
          minPolarAngle={0.1}          // Giới hạn góc nhìn cao nhất
          maxPolarAngle={Math.PI / 2}  // Giới hạn góc nhìn thấp nhất (ngang mặt bàn)
          makeDefault
        />
      </Canvas>
    </div>
  )
}
