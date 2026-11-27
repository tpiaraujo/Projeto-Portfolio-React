import { useEffect, useRef, useState } from 'react'

const stacks = [
  { nome: 'JavaScript', cor: '#e8c52b' },
  { nome: 'React', cor: '#49a9c5' },
  { nome: 'TypeScript', cor: '#3178c6' },
  { nome: 'HTML', cor: '#e36f45' },
  { nome: 'CSS', cor: '#3b82c4' },
]

function drawRoundedRect(context, x, y, width, height, radius) {
  context.beginPath()
  context.moveTo(x + radius, y)
  context.lineTo(x + width - radius, y)
  context.arcTo(x + width, y, x + width, y + radius, radius)
  context.lineTo(x + width, y + height - radius)
  context.arcTo(x + width, y + height, x + width - radius, y + height, radius)
  context.lineTo(x + radius, y + height)
  context.arcTo(x, y + height, x, y + height - radius, radius)
  context.lineTo(x, y + radius)
  context.arcTo(x, y, x + radius, y, radius)
  context.closePath()
}

export default function TechScene({ active }) {
  const canvasRef = useRef(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    if (!active || !canvasRef.current) return

    let cancelled = false
    let animationFrame = 0
    let resizeObserver
    let renderer
    let disposeScene = () => {}

    setFallback(false)

    import('three')
      .then((THREE) => {
        if (cancelled || !canvasRef.current) return

        const host = canvasRef.current
        const scene = new THREE.Scene()
        const camera = new THREE.OrthographicCamera(-4, 4, 1.4, -1.4, 0.1, 100)
        camera.position.z = 20
        camera.lookAt(0, 0, 0)

        try {
          renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
        } catch (error) {
          console.error('Não foi possível iniciar a animação 3D.', error)
          setFallback(true)
          return
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        renderer.setClearColor(0x000000, 0)
        renderer.domElement.setAttribute('aria-hidden', 'true')
        host.replaceChildren(renderer.domElement)

        const cards = stacks.map((stack, index) => {
          const canvas = document.createElement('canvas')
          canvas.width = 360
          canvas.height = 120
          const context = canvas.getContext('2d')

          drawRoundedRect(context, 4, 4, 352, 112, 28)
          context.fillStyle = '#ffffff'
          context.fill()
          context.lineWidth = 7
          context.strokeStyle = stack.cor
          context.stroke()
          context.fillStyle = '#14213d'
          context.font = '600 46px "Nunito Sans", sans-serif'
          context.textAlign = 'center'
          context.textBaseline = 'middle'
          context.fillText(stack.nome, 180, 62)

          const texture = new THREE.CanvasTexture(canvas)
          texture.colorSpace = THREE.SRGBColorSpace
          const front = new THREE.MeshBasicMaterial({ map: texture })
          const sides = new THREE.MeshBasicMaterial({ color: stack.cor })
          const mesh = new THREE.Mesh(
            new THREE.BoxGeometry(2.4, 0.68, 0.1),
            [sides, sides, sides, sides, front, sides],
          )

          mesh.userData.phase = index * 0.8
          mesh.userData.baseY = index % 2 === 0 ? 0.08 : -0.08
          mesh.position.z = index * 0.04
          scene.add(mesh)
          return mesh
        })

        const draw = (time) => {
          cards.forEach((card) => {
            const phase = card.userData.phase
            card.position.y = card.userData.baseY + Math.sin(time * 1.2 + phase) * 0.08
            card.rotation.x = Math.sin(time * 0.8 + phase) * 0.08
            card.rotation.y = Math.cos(time * 0.7 + phase) * 0.16
          })
          renderer.render(scene, camera)
        }

        const resize = () => {
          const width = host.clientWidth || 1
          const height = host.clientHeight || 1
          const viewHeight = 2.8
          const viewWidth = viewHeight * (width / height)

          camera.left = -viewWidth / 2
          camera.right = viewWidth / 2
          camera.top = viewHeight / 2
          camera.bottom = -viewHeight / 2
          camera.updateProjectionMatrix()
          renderer.setSize(width, height)

          const cardWidth = Math.min(2.4, (viewWidth * 0.92) / (cards.length * 1.12))
          const spacing = cardWidth * 1.12
          cards.forEach((card, index) => {
            card.scale.set(cardWidth / 2.4, 1, 1)
            card.position.x = (index - (cards.length - 1) / 2) * spacing
          })
        }

        resize()
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          draw(0)
        } else {
          const animate = (time) => {
            animationFrame = window.requestAnimationFrame(animate)
            draw(time * 0.001)
          }
          animationFrame = window.requestAnimationFrame(animate)
        }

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

          cards.forEach((card) => {
            card.geometry.dispose()
            card.material.forEach((material) => {
              if (material.map) material.map.dispose()
              material.dispose()
            })
          })
          renderer.dispose()
          if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement)
        }
      })
      .catch((error) => {
        if (!cancelled) {
          console.error('Não foi possível carregar a animação 3D.', error)
          setFallback(true)
        }
      })

    return () => {
      cancelled = true
      disposeScene()
    }
  }, [active])

  return (
    <div
      id="hero-tech-scene"
      className={active ? 'hero__tech-stage hero__tech-stage--active' : 'hero__tech-stage'}
    >
      <div className="hero__tech-canvas" ref={canvasRef} />
      {active && (
        <>
          <p className="visually-hidden">
            Tecnologias: {stacks.map((stack) => stack.nome).join(', ')}.
          </p>
          {fallback && (
            <ul className="hero__tech-fallback" aria-label="Tecnologias">
              {stacks.map((stack) => <li key={stack.nome}>{stack.nome}</li>)}
            </ul>
          )}
        </>
      )}
    </div>
  )
}
