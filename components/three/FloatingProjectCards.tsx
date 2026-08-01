'use client'

import { useRef, useMemo, useCallback, useState } from 'react'
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'

export interface Project {
  id: string
  title: string
  image: string
  technologies: string[]
}

export interface FloatingProjectCardsProps {
  projects?: Project[]
  cardWidth?: number
  cardHeight?: number
  animationSpeed?: number
  className?: string
}

const DEFAULT_PROJECTS: Project[] = [
  { id: '1', title: 'Project Alpha', image: '', technologies: ['React', 'Node'] },
  { id: '2', title: 'Project Beta', image: '', technologies: ['Next.js', 'TypeScript'] },
  { id: '3', title: 'Project Gamma', image: '', technologies: ['Python', 'AWS'] },
  { id: '4', title: 'Project Delta', image: '', technologies: ['Go', 'Postgres'] },
  { id: '5', title: 'Project Epsilon', image: '', technologies: ['Rust', 'WebGPU'] },
]

const CARD_POSITIONS = [
  { x: -2.8, y: 0.6, z: -0.8, rotX: 0.04, rotY: 0.12, floatPhase: 0 },
  { x: 0.3, y: 1.4, z: 0.6, rotX: -0.02, rotY: -0.06, floatPhase: 1.3 },
  { x: 2.5, y: 0.3, z: -0.5, rotX: 0.05, rotY: -0.14, floatPhase: 2.7 },
  { x: -1.2, y: -0.7, z: 0.1, rotX: -0.05, rotY: 0.09, floatPhase: 4.1 },
  { x: 1.8, y: -1.0, z: 0.4, rotX: 0.03, rotY: -0.08, floatPhase: 5.5 },
] as const

const HOVER_Z_OFFSET = 1.8
const HOVER_SCALE = 1.08
const FLOAT_AMPLITUDE = 0.08
const FLOAT_SPEED = 0.4
const IDLE_ROT_AMPLITUDE = 0.015

function createCardTexture(project: Project, width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width * 2
  canvas.height = height * 2
  const ctx = canvas.getContext('2d')!
  const s = 2

  ctx.clearRect(0, 0, canvas.width, canvas.height)

  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
  gradient.addColorStop(0, 'rgba(255,255,255,0.04)')
  gradient.addColorStop(1, 'rgba(255,255,255,0.01)')
  ctx.fillStyle = gradient
  roundRect(ctx, s, s, canvas.width - s * 2, canvas.height - s * 2, 16 * s)
  ctx.fill()

  ctx.strokeStyle = 'rgba(255,255,255,0.08)'
  ctx.lineWidth = 1 * s
  roundRect(ctx, s * 0.5, s * 0.5, canvas.width - s, canvas.height - s, 16 * s)
  ctx.stroke()

  const imgX = 16 * s
  const imgY = 16 * s
  const imgW = (width - 32) * s
  const imgH = 80 * s
  const thumbGradient = ctx.createLinearGradient(imgX, imgY, imgX, imgY + imgH)
  thumbGradient.addColorStop(0, '#3b82f6')
  thumbGradient.addColorStop(0.5, '#06b6d4')
  thumbGradient.addColorStop(1, '#8b5cf6')
  ctx.fillStyle = thumbGradient
  roundRect(ctx, imgX, imgY, imgW, imgH, 10 * s)
  ctx.fill()

  ctx.fillStyle = 'rgba(255,255,255,0.15)'
  ctx.font = `bold ${11 * s}px system-ui, -apple-system, sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('PROJECT THUMBNAIL', imgX + imgW / 2, imgY + imgH / 2)

  ctx.fillStyle = '#ffffff'
  ctx.font = `bold ${16 * s}px system-ui, -apple-system, sans-serif`
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  ctx.fillText(project.title, 16 * s, imgY + imgH + 16 * s)

  let badgeX = 16 * s
  const badgeY = (imgY + imgH + 16 * s) + 26 * s
  const badgeH = 22 * s
  const badgeRadius = 6 * s

  for (const tech of project.technologies) {
    ctx.font = `${11 * s}px system-ui, -apple-system, sans-serif`
    const textWidth = ctx.measureText(tech).width
    const badgeW = textWidth + 16 * s

    ctx.fillStyle = 'rgba(255,255,255,0.1)'
    roundRect(ctx, badgeX, badgeY, badgeW, badgeH, badgeRadius)
    ctx.fill()

    ctx.fillStyle = 'rgba(255,255,255,0.7)'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText(tech, badgeX + 8 * s, badgeY + badgeH / 2)

    badgeX += badgeW + 8 * s
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, r: number,
) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.arcTo(x + w, y, x + w, y + r, r)
  ctx.lineTo(x + w, y + h - r)
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r)
  ctx.lineTo(x + r, y + h)
  ctx.arcTo(x, y + h, x, y + h - r, r)
  ctx.lineTo(x, y + r)
  ctx.arcTo(x, y, x + r, y, r)
  ctx.closePath()
}

function springStep(
  v: number, vel: number, target: number,
  stiffness: number, damping: number, dt: number,
): [number, number] {
  const force = (target - v) * stiffness
  vel += force * dt
  vel *= 1 - Math.min(damping * dt, 0.95)
  v += vel * dt
  return [v, vel]
}

interface CardState {
  z: number
  scale: number
  glowOpacity: number
  zVel: number
  scaleVel: number
  glowVel: number
}

interface ProjectCardProps {
  project: Project
  index: number
  hovered: string | null
  setHovered: (id: string | null) => void
  hoveredRef: React.MutableRefObject<string | null>
  cardWidth: number
  cardHeight: number
  speed: number
}

function ProjectCard({
  project, index, hovered, setHovered, hoveredRef,
  cardWidth, cardHeight, speed,
}: ProjectCardProps) {
  const groupRef = useRef<THREE.Group>(null)
  const meshRef = useRef<THREE.Mesh>(null)
  const glowRef = useRef<THREE.Mesh>(null)
  const state = useRef<CardState>({
    z: 0, scale: 1, glowOpacity: 0,
    zVel: 0, scaleVel: 0, glowVel: 0,
  })
  const mouse = useRef({ x: 0, y: 0 })
  const isHovered = hovered === project.id

  const pos = CARD_POSITIONS[index]
  const baseZ = pos.z

  const texture = useMemo(
    () => createCardTexture(project, cardWidth * 100, cardHeight * 100),
    [project, cardWidth, cardHeight],
  )

  const handlePointerOver = useCallback((e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    hoveredRef.current = project.id
    setHovered(project.id)
  }, [project.id, setHovered, hoveredRef])

  const handlePointerOut = useCallback(() => {
    if (hoveredRef.current === project.id) {
      hoveredRef.current = null
      setHovered(null)
    }
  }, [setHovered, hoveredRef])

  const handlePointerMove = useCallback((e: ThreeEvent<PointerEvent>) => {
    if (e.uv) {
      mouse.current.x = (e.uv.x - 0.5) * 2
      mouse.current.y = (e.uv.y - 0.5) * 2
    }
  }, [])

  const tOffset = useMemo(() => pos.floatPhase, [pos.floatPhase])

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = clock.getElapsedTime() * speed
    const targetZ = isHovered ? (baseZ + HOVER_Z_OFFSET) : baseZ
    const targetScale = isHovered ? HOVER_SCALE : 1
    const targetGlow = isHovered ? 0.5 : 0

    const [newZ, newZVel] = springStep(state.current.z, state.current.zVel, targetZ, 140, 22, dt)
    const [newScale, newScaleVel] = springStep(state.current.scale, state.current.scaleVel, targetScale, 200, 26, dt)
    const [newGlow, newGlowVel] = springStep(state.current.glowOpacity, state.current.glowVel, targetGlow, 100, 18, dt)
    state.current = { z: newZ, scale: newScale, glowOpacity: newGlow, zVel: newZVel, scaleVel: newScaleVel, glowVel: newGlowVel }

    if (groupRef.current) {
      const floatOffset = Math.sin(t * FLOAT_SPEED + tOffset) * FLOAT_AMPLITUDE
      groupRef.current.position.x = pos.x + (isHovered ? mouse.current.x * 0.05 : 0)
      groupRef.current.position.y = pos.y + floatOffset + (isHovered ? mouse.current.y * 0.05 : 0)
      groupRef.current.position.z = newZ
      groupRef.current.scale.setScalar(newScale)

      const idleRotX = Math.sin(t * 0.3 + tOffset) * IDLE_ROT_AMPLITUDE
      const idleRotY = Math.sin(t * 0.2 + tOffset * 1.5) * IDLE_ROT_AMPLITUDE
      groupRef.current.rotation.x = pos.rotX + idleRotX
      groupRef.current.rotation.y = pos.rotY + idleRotY
    }

    if (glowRef.current) {
      glowRef.current.scale.setScalar(1 + newGlow * 0.3)
    }
  })

  const isOtherDimmed = hovered !== null && !isHovered

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onPointerMove={handlePointerMove}
      >
        <planeGeometry args={[cardWidth, cardHeight]} />
        <meshPhysicalMaterial
          map={texture}
          transparent
          roughness={0.15}
          metalness={0.3}
          clearcoat={0.2}
          clearcoatRoughness={0.3}
          side={THREE.DoubleSide}
          opacity={isOtherDimmed ? 0.35 : 1}
        />
      </mesh>

      <mesh ref={glowRef} scale={[1.1, 1.1, 1]}>
        <planeGeometry args={[cardWidth, cardHeight]} />
        <meshBasicMaterial
          transparent
          opacity={state.current.glowOpacity * 0.35}
          color="#6366f1"
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh position={[0, 0, -0.02]} scale={[0.98, 0.98, 1]}>
        <planeGeometry args={[cardWidth, cardHeight]} />
        <meshBasicMaterial
          transparent
          opacity={isHovered ? 0.15 : 0.06}
          color="#000"
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

function Scene({ projects, cardWidth, cardHeight, speed }: {
  projects: Project[]
  cardWidth: number
  cardHeight: number
  speed: number
}) {
  const [hovered, setHovered] = useState<string | null>(null)
  const hoveredRef = useRef<string | null>(null)

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={2} />
      <pointLight position={[-5, 3, 3]} intensity={1} color="#6366f1" />

      {projects.slice(0, 5).map((project, i) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={i}
          hovered={hovered}
          setHovered={setHovered}
          hoveredRef={hoveredRef}
          cardWidth={cardWidth}
          cardHeight={cardHeight}
          speed={speed}
        />
      ))}
    </>
  )
}

export function FloatingProjectCards({
  projects = DEFAULT_PROJECTS,
  cardWidth = 2.2,
  cardHeight = 1.4,
  animationSpeed = 1,
  className,
}: FloatingProjectCardsProps) {
  return (
    <div className={className} style={{ width: '100%', height: '100%', minHeight: 400 }}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true }}
      >
        <Scene
          projects={projects}
          cardWidth={cardWidth}
          cardHeight={cardHeight}
          speed={animationSpeed}
        />
      </Canvas>
    </div>
  )
}
