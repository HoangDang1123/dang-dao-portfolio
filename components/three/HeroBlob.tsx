'use client'

import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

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

  // 1. Tạo Canvas Texture chữ gradient kèm ảnh chân dung trên màn hình laptop
  const screenTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 696
    const ctx = canvas.getContext('2d')!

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

  // 3. Tự động xoay chậm quanh trục Y
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.12
      groupRef.current.position.y = Math.sin(t * 0.4) * 0.04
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
      </group>
    </group>
  )
}

export function HeroBlob({ size = 700 }: HeroBlobProps) {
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
    <div ref={containerRef} style={{ width: size, height: size, position: 'relative', overflow: 'hidden' }}>
      <Canvas
        // ĐIỀU CHỈNH QUAN TRỌNG:
        // - Nâng position.z lên 5.6 (lùi camera xa ra sau để mở rộng khoảng trống xung quanh vật thể).
        // - Nâng position.y lên 1.2 (nhìn từ trên xuống nhiều hơn giúp thấy rõ tổng quan phần bàn phím).
        // - Giảm fov xuống 32 để thu gọn góc ống kính, tránh làm mô hình bị biến dạng tiêu cự khi kéo xa.
        camera={{ position: [0, 1.2, 5.6], fov: 44 }}
        dpr={[1, 1.5]}
        frameloop={isVisible ? 'always' : 'never'}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.9} />

        <LaptopScene />

        <OrbitControls
          enableZoom={true}            // Cho phép người dùng cuộn phóng to/thu nhỏ nếu cần nhìn gần hơn
          enablePan={false}            // Khóa pan camera, giữ laptop ở giữa tâm
          minPolarAngle={0.1}          // Giới hạn góc nhìn cao nhất
          maxPolarAngle={Math.PI / 2}  // Giới hạn góc nhìn thấp nhất (ngang mặt bàn)
          makeDefault
        />
      </Canvas>
    </div>
  )
}
