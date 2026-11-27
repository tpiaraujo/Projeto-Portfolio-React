import { useEffect, useRef, useState } from 'react'
import { perfil } from '../data/portfolio.js'

function addSphere(THREE, parent, material, position, scale) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), material)
  mesh.position.set(...position)
  mesh.scale.set(...scale)
  parent.add(mesh)
  return mesh
}

function addTube(THREE, parent, points, radius, material) {
  const curve = new THREE.CatmullRomCurve3(
    points.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
  )
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, radius, 8, false), material)
  parent.add(mesh)
  return mesh
}

function createBust(THREE, scene) {
  const bust = new THREE.Group()
  scene.add(bust)

  const skin = new THREE.MeshStandardMaterial({ color: '#c9947d', roughness: 0.78 })
  const hair = new THREE.MeshStandardMaterial({ color: '#2a211e', roughness: 0.88 })
  const facialHair = new THREE.MeshStandardMaterial({ color: '#5b453a', roughness: 0.9 })
  const shirt = new THREE.MeshStandardMaterial({ color: '#17191e', roughness: 0.86 })
  const chain = new THREE.MeshStandardMaterial({ color: '#aaa39a', metalness: 0.55, roughness: 0.4 })
  const eyeWhite = new THREE.MeshStandardMaterial({ color: '#f4eee8', roughness: 0.5 })
  const iris = new THREE.MeshStandardMaterial({ color: '#49362b', roughness: 0.5 })
  const pupil = new THREE.MeshStandardMaterial({ color: '#171413', roughness: 0.4 })
  const teeth = new THREE.MeshStandardMaterial({ color: '#f3e7d6', roughness: 0.55 })

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.82, 48, 32), skin)
  head.scale.set(0.75, 0.98, 0.62)
  head.position.y = 0.36
  bust.add(head)

  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.78, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.44),
    hair,
  )
  hairCap.scale.set(0.76, 0.58, 0.62)
  hairCap.position.set(0, 0.92, -0.05)
  bust.add(hairCap)

  const hairline = new THREE.Shape()
  hairline.moveTo(-0.6, 0.79)
  hairline.bezierCurveTo(-0.7, 0.98, -0.59, 1.24, -0.36, 1.31)
  hairline.bezierCurveTo(-0.16, 1.39, 0.06, 1.31, 0.21, 1.22)
  hairline.bezierCurveTo(0.39, 1.13, 0.55, 0.94, 0.58, 0.78)
  hairline.bezierCurveTo(0.44, 0.84, 0.35, 0.82, 0.23, 0.77)
  hairline.bezierCurveTo(0.1, 0.72, 0.02, 0.74, -0.1, 0.79)
  hairline.bezierCurveTo(-0.27, 0.86, -0.43, 0.74, -0.6, 0.79)
  hairline.closePath()
  const fringe = new THREE.Mesh(
    new THREE.ExtrudeGeometry(hairline, {
      depth: 0.1,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.025,
      bevelThickness: 0.025,
      steps: 1,
    }),
    hair,
  )
  fringe.position.z = 0.39
  bust.add(fringe)

  const hairHighlight = new THREE.MeshStandardMaterial({ color: '#453630', roughness: 0.9 })
  addTube(THREE, bust, [[-0.37, 1.1, 0.52], [-0.2, 1.23, 0.52], [0.02, 1.29, 0.52]], 0.006, hairHighlight)
  addTube(THREE, bust, [[-0.1, 1.11, 0.52], [0.12, 1.21, 0.52], [0.34, 1.13, 0.52]], 0.006, hairHighlight)

  addSphere(THREE, bust, hair, [-0.55, 0.34, -0.01], [0.065, 0.16, 0.09])
  addSphere(THREE, bust, hair, [0.55, 0.34, -0.01], [0.065, 0.16, 0.09])
  addSphere(THREE, bust, skin, [-0.61, 0.28, 0], [0.095, 0.14, 0.08])
  addSphere(THREE, bust, skin, [0.61, 0.28, 0], [0.095, 0.14, 0.08])

  for (const x of [-0.23, 0.23]) {
    addSphere(THREE, bust, eyeWhite, [x, 0.57, 0.445], [0.075, 0.033, 0.023])
    addSphere(THREE, bust, iris, [x, 0.57, 0.465], [0.027, 0.027, 0.012])
    addSphere(THREE, bust, pupil, [x, 0.57, 0.476], [0.013, 0.017, 0.008])
  }

  addTube(THREE, bust, [[-0.34, 0.69, 0.41], [-0.23, 0.72, 0.45], [-0.12, 0.7, 0.44]], 0.01, hair)
  addTube(THREE, bust, [[0.12, 0.7, 0.44], [0.23, 0.72, 0.45], [0.34, 0.69, 0.41]], 0.01, hair)
  addSphere(THREE, bust, skin, [0, 0.4, 0.49], [0.045, 0.13, 0.055])
  addSphere(THREE, bust, skin, [0, 0.29, 0.535], [0.07, 0.045, 0.05])

  addTube(THREE, bust, [[-0.14, 0.13, 0.49], [-0.07, 0.12, 0.52], [0, 0.13, 0.53]], 0.011, facialHair)
  addTube(THREE, bust, [[0, 0.13, 0.53], [0.07, 0.12, 0.52], [0.14, 0.13, 0.49]], 0.011, facialHair)
  addSphere(THREE, bust, facialHair, [0, 0.035, 0.49], [0.19, 0.045, 0.022])
  addSphere(THREE, bust, teeth, [0, 0.052, 0.511], [0.145, 0.017, 0.007])
  addSphere(THREE, bust, facialHair, [0, -0.17, 0.44], [0.085, 0.04, 0.018])

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.32, 0.45, 32), skin)
  neck.position.y = -0.68
  bust.add(neck)

  const shoulders = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), shirt)
  shoulders.scale.set(0.98, 0.34, 0.45)
  shoulders.position.y = -1.15
  bust.add(shoulders)

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.018, 10, 40), shirt)
  collar.rotation.x = Math.PI / 2
  collar.position.set(0, -0.9, 0.08)
  bust.add(collar)

  addTube(
    THREE,
    bust,
    [[-0.38, -1.03, 0.32], [-0.27, -1.16, 0.41], [0, -1.29, 0.45], [0.27, -1.16, 0.41], [0.38, -1.03, 0.32]],
    0.008,
    chain,
  )

  return bust
}

export default function AboutIntro({ onFinish }) {
  const canvasRef = useRef(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    let cancelled = false
    let animationFrame = 0
    let resizeObserver
    let renderer
    let disposeScene = () => {}

    import('three')
      .then((THREE) => {
        if (cancelled || !canvasRef.current) return

        const host = canvasRef.current
        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100)
        camera.position.set(0, 0, 7.2)
        camera.lookAt(0, 0, 0)

        try {
          renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
        } catch (error) {
          console.error('Não foi possível iniciar o busto 3D.', error)
          setFallback(true)
          return
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.setClearColor(0x000000, 0)
        renderer.domElement.setAttribute('aria-hidden', 'true')
        host.replaceChildren(renderer.domElement)

        scene.add(new THREE.AmbientLight(0xffe4d4, 1.9))
        const keyLight = new THREE.DirectionalLight(0xfff4e9, 2.7)
        keyLight.position.set(-3.5, 4, 5)
        scene.add(keyLight)
        const fillLight = new THREE.DirectionalLight(0x7284c8, 1.15)
        fillLight.position.set(3.5, 1, -2)
        scene.add(fillLight)

        const bust = createBust(THREE, scene)
        bust.rotation.y = -0.04

        const draw = (time) => {
          const progress = Math.min(time / 4500, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          bust.rotation.y = -0.04 + eased * 0.3
          bust.rotation.x = Math.sin(progress * Math.PI) * 0.035
          bust.position.y = Math.sin(progress * Math.PI) * 0.045
          bust.scale.setScalar(0.94 + eased * 0.06)
          renderer.render(scene, camera)
        }

        const resize = () => {
          const width = host.clientWidth || 1
          const height = host.clientHeight || 1
          camera.aspect = width / height
          camera.updateProjectionMatrix()
          renderer.setSize(width, height)
        }

        resize()
        const startedAt = performance.now()
        const animate = (now) => {
          draw(now - startedAt)
          if (now - startedAt < 4500) {
            animationFrame = window.requestAnimationFrame(animate)
          }
        }
        animationFrame = window.requestAnimationFrame(animate)

        if (window.ResizeObserver) {
          resizeObserver = new ResizeObserver(resize)
          resizeObserver.observe(host)
        } else {
          window.addEventListener('resize', resize)
        }

        disposeScene = () => {
          if (animationFrame) window.cancelAnimationFrame(animationFrame)
          if (resizeObserver) resizeObserver.disconnect()
          else window.removeEventListener('resize', resize)

          scene.traverse((object) => {
            if (object.geometry) object.geometry.dispose()
            if (object.material) {
              const materials = Array.isArray(object.material) ? object.material : [object.material]
              materials.forEach((material) => material.dispose())
            }
          })
          renderer.dispose()
          if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement)
        }
      })
      .catch((error) => {
        if (!cancelled) {
          console.error('Não foi possível carregar o busto 3D.', error)
          setFallback(true)
        }
      })

    return () => {
      cancelled = true
      disposeScene()
    }
  }, [])

  return (
    <div className="about-intro" aria-label={`Introdução 3D de ${perfil.nome}`}>
      <div className="about-intro__stage" ref={canvasRef} aria-hidden="true">
        {fallback && (
          <svg className="about-intro__fallback" viewBox="0 0 320 420" aria-hidden="true">
            <ellipse cx="160" cy="374" rx="118" ry="38" fill="#17191e" />
            <path d="M119 322h82v-86h-82z" fill="#c9947d" />
            <ellipse cx="160" cy="148" rx="70" ry="92" fill="#c9947d" />
            <path d="M91 145c-8-81 24-112 73-112 55 0 83 39 64 111-8-19-20-28-35-32-23 23-63 25-102 8z" fill="#2a211e" />
            <ellipse cx="135" cy="147" rx="6" ry="4" fill="#241b18" />
            <ellipse cx="185" cy="147" rx="6" ry="4" fill="#241b18" />
            <path d="M128 190c20 17 47 17 66 0" fill="none" stroke="#49332b" strokeWidth="8" strokeLinecap="round" />
            <path d="M132 190c17 10 39 10 58 0" fill="none" stroke="#f3e7d6" strokeWidth="5" strokeLinecap="round" />
            <path d="M126 207c-5 24 6 36 34 36 28 0 39-12 34-36" fill="none" stroke="#49332b" strokeWidth="5" strokeLinecap="round" />
            <path d="M43 366c12-51 49-73 117-73s105 22 117 73" fill="#17191e" />
          </svg>
        )}
      </div>
      <div className="about-intro__caption">
        <p>Uma breve apresentação</p>
        <h1>{perfil.nome}</h1>
      </div>
      <button className="about-intro__skip" type="button" onClick={onFinish}>
        Pular introdução
      </button>
      <div className="about-intro__progress" aria-hidden="true" />
    </div>
  )
}
