import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export interface NeuralNetworkCanvasProps {
  variant: 'hero' | 'about'
  reducedMotion?: boolean
  onError?: () => void
}

function createGlowSpriteTexture(): THREE.CanvasTexture {
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  )
  grad.addColorStop(0, 'rgba(245, 242, 255, 1)')
  grad.addColorStop(0.28, 'rgba(228, 224, 255, 0.85)')
  grad.addColorStop(0.6, 'rgba(177, 170, 240, 0.32)')
  grad.addColorStop(1, 'rgba(98, 89, 168, 0)')

  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)

  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
}

function createCoreAuraMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      outerColor: { value: new THREE.Color('#B1AAF0') },
      innerColor: { value: new THREE.Color('#8179CF') },
    },
    vertexShader: `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 outerColor;
      uniform vec3 innerColor;
      varying vec3 vNormal;
      void main() {
        float rim = pow(0.72 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.8);
        vec3 col = mix(innerColor, outerColor, clamp(rim, 0.0, 1.0));
        gl_FragColor = vec4(col, clamp(rim * 0.85, 0.0, 0.8));
      }
    `,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  })
}

export default function NeuralNetworkCanvas({
  variant,
  reducedMotion = false,
  onError,
}: NeuralNetworkCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      onError?.()
      return
    }

    const disposables: Array<{ dispose: () => void }> = []
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item)
      return item
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.1
    renderer.setClearColor(0x000000, 0)

    const width = container.clientWidth || 460
    const height = container.clientHeight || 460
    renderer.setSize(width, height)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100)
    camera.position.set(0, 0.1, variant === 'hero' ? 7.2 : 6.6)

    // Lavender & periwinkle lighting
    const ambient = new THREE.AmbientLight('#6259A8', 1.0)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight('#F5F2FF', 2.0)
    keyLight.position.set(-3.5, 4, 5)
    scene.add(keyLight)

    const coreLight = new THREE.PointLight('#B1AAF0', 3.4, 9)
    coreLight.position.set(0, 0, 0)
    scene.add(coreLight)

    const rootGroup = new THREE.Group()
    scene.add(rootGroup)

    const networkGroup = new THREE.Group()
    rootGroup.add(networkGroup)

    // 1. Central Luminous AI Core (layered glowing spheres + thin holographic rings)
    const coreRadius = variant === 'hero' ? 0.44 : 0.34
    const innerCoreGeo = track(new THREE.SphereGeometry(coreRadius, 40, 40))
    const innerCoreMat = track(
      new THREE.MeshPhysicalMaterial({
        color: '#F5F2FF',
        emissive: '#B1AAF0',
        emissiveIntensity: 1.05,
        roughness: 0.15,
        clearcoat: 1.0,
      }),
    )
    const coreMesh = new THREE.Mesh(innerCoreGeo, innerCoreMat)
    networkGroup.add(coreMesh)

    const auraGeo = track(new THREE.SphereGeometry(coreRadius * 1.48, 36, 36))
    const auraMat = track(createCoreAuraMaterial())
    const auraMesh = new THREE.Mesh(auraGeo, auraMat)
    networkGroup.add(auraMesh)

    // Delicate holographic instrumentation rings around core
    const gimbalMatA = track(
      new THREE.MeshBasicMaterial({
        color: '#E4E0FF',
        transparent: true,
        opacity: 0.42,
      }),
    )
    const gimbalMatB = track(
      new THREE.MeshBasicMaterial({
        color: '#8179CF',
        transparent: true,
        opacity: 0.36,
      }),
    )

    const gimbalRingA = new THREE.Mesh(
      track(new THREE.TorusGeometry(coreRadius * 1.85, 0.009, 12, 96)),
      gimbalMatA,
    )
    gimbalRingA.rotation.set(1.15, 0.4, 0)
    networkGroup.add(gimbalRingA)

    const gimbalRingB = new THREE.Mesh(
      track(new THREE.TorusGeometry(coreRadius * 2.25, 0.007, 12, 96)),
      gimbalMatB,
    )
    gimbalRingB.rotation.set(-0.85, 0.6, 0.3)
    networkGroup.add(gimbalRingB)

    // 2. Interconnected Neural Nodes distributed in 3D layers
    interface NodeSpec {
      pos: THREE.Vector3
      mesh: THREE.Mesh
      baseScale: number
      phase: number
      isHub: boolean
    }

    const nodeCount = variant === 'hero' ? 28 : 16
    const maxRadius = variant === 'hero' ? 2.35 : 1.72
    const minRadius = variant === 'hero' ? 0.98 : 0.72
    const nodes: NodeSpec[] = []

    const nodeGeo = track(new THREE.SphereGeometry(0.068, 20, 20))
    const hubRingGeo = track(new THREE.RingGeometry(0.09, 0.115, 24))
    const hubRingMat = track(
      new THREE.MeshBasicMaterial({
        color: '#E4E0FF',
        transparent: true,
        opacity: 0.48,
        side: THREE.DoubleSide,
      }),
    )

    const nodeColors = ['#E4E0FF', '#B1AAF0', '#8179CF']
    const nodeMaterials = nodeColors.map((hex) =>
      track(
        new THREE.MeshPhysicalMaterial({
          color: hex,
          emissive: hex,
          emissiveIntensity: 0.55,
          roughness: 0.22,
          clearcoat: 0.85,
        }),
      ),
    )

    // Deterministic Fibonacci-sphere + layered radial offsets for balanced structure
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < nodeCount; i++) {
      const yNorm = 1 - (i / Math.max(1, nodeCount - 1)) * 2
      const radiusAtY = Math.sqrt(Math.max(0, 1 - yNorm * yNorm))
      const theta = goldenAngle * i + (variant === 'about' ? 0.65 : 0.15)

      const layerFactor = ((i * 37) % 10) / 10
      const r = minRadius + layerFactor * (maxRadius - minRadius)

      const pos = new THREE.Vector3(
        Math.cos(theta) * radiusAtY * r * 1.14,
        yNorm * r * 0.88,
        Math.sin(theta) * radiusAtY * r * 0.82,
      )

      const isHub = i % 5 === 0
      const baseScale = isHub ? 1.25 : 0.72 + (i % 3) * 0.18
      const mesh = new THREE.Mesh(nodeGeo, nodeMaterials[i % nodeMaterials.length])
      mesh.position.copy(pos)
      mesh.scale.setScalar(baseScale)

      if (isHub) {
        const halo = new THREE.Mesh(hubRingGeo, hubRingMat)
        halo.lookAt(camera.position)
        mesh.add(halo)
      }

      networkGroup.add(mesh)
      nodes.push({
        pos,
        mesh,
        baseScale,
        phase: i * 0.75,
        isHub,
      })
    }

    // 3. Build Thin Glowing Connections (Node <-> Node & Core <-> Hubs)
    interface EdgeSpec {
      start: THREE.Vector3
      end: THREE.Vector3
      phase: number
    }
    const edges: EdgeSpec[] = []
    const edgeThreshold = variant === 'hero' ? 1.55 : 1.25
    const origin = new THREE.Vector3(0, 0, 0)

    for (let i = 0; i < nodes.length; i++) {
      // Connect inner/hub nodes directly to AI core
      if (nodes[i].isHub || nodes[i].pos.length() < minRadius + 0.35) {
        edges.push({
          start: origin,
          end: nodes[i].pos,
          phase: i * 0.5,
        })
      }

      // Connect nearby neighbors
      let connections = 0
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = nodes[i].pos.distanceTo(nodes[j].pos)
        if (dist < edgeThreshold && connections < 3) {
          edges.push({
            start: nodes[i].pos,
            end: nodes[j].pos,
            phase: (i + j) * 0.4,
          })
          connections++
        }
      }
    }

    const linePositions = new Float32Array(edges.length * 2 * 3)
    const lineColors = new Float32Array(edges.length * 2 * 3)

    edges.forEach((edge, idx) => {
      const base = idx * 6
      linePositions[base] = edge.start.x
      linePositions[base + 1] = edge.start.y
      linePositions[base + 2] = edge.start.z
      linePositions[base + 3] = edge.end.x
      linePositions[base + 4] = edge.end.y
      linePositions[base + 5] = edge.end.z
    })

    const linesGeo = track(new THREE.BufferGeometry())
    linesGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3))
    const colorAttr = new THREE.BufferAttribute(lineColors, 3)
    linesGeo.setAttribute('color', colorAttr)

    const linesMat = track(
      new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.48,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    )
    const connectionLines = new THREE.LineSegments(linesGeo, linesMat)
    networkGroup.add(connectionLines)

    // 4. Flowing Data Particles traveling along selected connections
    const packetEdges = edges.filter((_, idx) => idx % 2 === 0).slice(0, 28)
    const packetPositions = new Float32Array(packetEdges.length * 3)
    const packetGeo = track(new THREE.BufferGeometry())
    const packetPosAttr = new THREE.BufferAttribute(packetPositions, 3)
    packetGeo.setAttribute('position', packetPosAttr)

    const glowSprite = track(createGlowSpriteTexture())
    const packetMat = track(
      new THREE.PointsMaterial({
        size: variant === 'hero' ? 0.19 : 0.16,
        map: glowSprite,
        color: '#F5F2FF',
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    )
    const dataPackets = new THREE.Points(packetGeo, packetMat)
    networkGroup.add(dataPackets)

    // 5. Subtle Circuit / Processor Trace Accents in the background plane
    const circuitPoints =
      variant === 'hero'
        ? [
            [
              new THREE.Vector3(-2.6, 1.35, -0.9),
              new THREE.Vector3(-1.95, 1.35, -0.9),
              new THREE.Vector3(-1.6, 1.0, -0.9),
            ],
            [
              new THREE.Vector3(2.6, -1.2, -0.9),
              new THREE.Vector3(1.85, -1.2, -0.9),
              new THREE.Vector3(1.5, -0.85, -0.9),
            ],
          ]
        : [
            [
              new THREE.Vector3(-2.0, -1.05, -0.7),
              new THREE.Vector3(-1.45, -1.05, -0.7),
              new THREE.Vector3(-1.18, -0.78, -0.7),
            ],
            [
              new THREE.Vector3(1.95, 1.0, -0.7),
              new THREE.Vector3(1.4, 1.0, -0.7),
              new THREE.Vector3(1.15, 0.75, -0.7),
            ],
          ]

    const circuitMat = track(
      new THREE.LineBasicMaterial({
        color: '#8179CF',
        transparent: true,
        opacity: 0.28,
      }),
    )
    circuitPoints.forEach((pts) => {
      const cGeo = track(new THREE.BufferGeometry().setFromPoints(pts))
      const cLine = new THREE.Line(cGeo, circuitMat)
      networkGroup.add(cLine)
    })

    // Pointer parallax state
    const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 }

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion || e.pointerType !== 'mouse') return
      const rect = container.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
      pointer.targetX = THREE.MathUtils.clamp(nx, -1, 1)
      pointer.targetY = THREE.MathUtils.clamp(ny, -1, 1)
    }

    const handlePointerLeave = () => {
      pointer.targetX = 0
      pointer.targetY = 0
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    container.addEventListener('pointerleave', handlePointerLeave)

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const nextW = Math.max(1, entry.contentRect.width)
      const nextH = Math.max(1, entry.contentRect.height)
      camera.aspect = nextW / nextH
      camera.updateProjectionMatrix()
      renderer.setSize(nextW, nextH)
    })
    resizeObserver.observe(container)

    let isVisible = true
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.02 },
    )
    intersectionObserver.observe(container)

    const baseColor = new THREE.Color('#6259A8')
    const peakColor = new THREE.Color('#E4E0FF')
    const workColorA = new THREE.Color()
    const workColorB = new THREE.Color()

    const clock = new THREE.Clock()
    let frameId = 0

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime()

      // Gentle neural network rotation & core pulse
      if (!reducedMotion) {
        networkGroup.rotation.y =
          elapsed * (variant === 'hero' ? 0.11 : -0.09)
        networkGroup.rotation.x = Math.sin(elapsed * 0.35) * 0.08
        networkGroup.position.y = Math.sin(elapsed * 0.75) * 0.05

        const corePulse = 1 + Math.sin(elapsed * 2.1) * 0.045
        coreMesh.scale.setScalar(corePulse)
        auraMesh.scale.setScalar(1 + Math.sin(elapsed * 2.1 - 0.5) * 0.06)

        gimbalRingA.rotation.z = elapsed * 0.24
        gimbalRingB.rotation.z = -elapsed * 0.19

        // Gentle node pulsing
        for (const node of nodes) {
          const pulse = 1 + Math.sin(elapsed * 2.2 + node.phase) * 0.14
          node.mesh.scale.setScalar(node.baseScale * pulse)
          if (node.isHub && node.mesh.children[0]) {
            node.mesh.children[0].lookAt(camera.position)
          }
        }
      }

      // Flowing light wave along connection lines
      for (let i = 0; i < edges.length; i++) {
        const waveA = reducedMotion
          ? 0.45
          : 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(elapsed * 1.9 - edges[i].phase))
        const waveB = reducedMotion
          ? 0.65
          : 0.25 +
            0.75 * (0.5 + 0.5 * Math.sin(elapsed * 1.9 - edges[i].phase - 1.1))

        workColorA.copy(baseColor).lerp(peakColor, waveA)
        workColorB.copy(baseColor).lerp(peakColor, waveB)

        const offset = i * 6
        lineColors[offset] = workColorA.r
        lineColors[offset + 1] = workColorA.g
        lineColors[offset + 2] = workColorA.b
        lineColors[offset + 3] = workColorB.r
        lineColors[offset + 4] = workColorB.g
        lineColors[offset + 5] = workColorB.b
      }
      colorAttr.needsUpdate = true

      // Data particles traveling along edges
      for (let i = 0; i < packetEdges.length; i++) {
        const edge = packetEdges[i]
        const speed = 0.28 + (i % 4) * 0.09
        const t = reducedMotion ? 0.5 : (elapsed * speed + edge.phase) % 1
        const offset = i * 3
        packetPositions[offset] = THREE.MathUtils.lerp(edge.start.x, edge.end.x, t)
        packetPositions[offset + 1] = THREE.MathUtils.lerp(edge.start.y, edge.end.y, t)
        packetPositions[offset + 2] = THREE.MathUtils.lerp(edge.start.z, edge.end.z, t)
      }
      packetPosAttr.needsUpdate = true

      if (!reducedMotion) {
        pointer.currentX += (pointer.targetX - pointer.currentX) * 0.06
        pointer.currentY += (pointer.targetY - pointer.currentY) * 0.06
        rootGroup.rotation.y = pointer.currentX * 0.2
        rootGroup.rotation.x = -pointer.currentY * 0.14
      }

      renderer.render(scene, camera)
    }

    const animate = () => {
      frameId = window.requestAnimationFrame(animate)
      if (isVisible) {
        renderFrame()
      }
    }

    if (reducedMotion) {
      renderFrame()
    } else {
      animate()
    }

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', handlePointerMove)
      container.removeEventListener('pointerleave', handlePointerLeave)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()

      for (const item of disposables) {
        item.dispose()
      }
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [variant, reducedMotion, onError])

  return <div ref={containerRef} aria-hidden="true" className="h-full w-full" />
}
