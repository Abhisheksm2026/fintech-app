import { useEffect, useRef } from 'react'

// PulseGrid — a quiet lattice of nodes with light pulses travelling along
// connections, evoking a settlement/transaction network. This is the page's
// signature visual element.
export default function PulseGrid() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf
    let w, h, nodes, pulses
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    function resize() {
      w = canvas.parentElement.clientWidth
      h = canvas.parentElement.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.scale(dpr, dpr)
      build()
    }

    function build() {
      const cols = Math.max(6, Math.floor(w / 110))
      const rows = Math.max(4, Math.floor(h / 110))
      nodes = []
      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const x = (i / cols) * w + (Math.random() - 0.5) * 40
          const y = (j / rows) * h + (Math.random() - 0.5) * 40
          nodes.push({ x, y, r: Math.random() * 1.4 + 0.6 })
        }
      }
      pulses = []
      for (let i = 0; i < 14; i++) spawnPulse()
    }

    function spawnPulse() {
      if (!nodes.length) return
      const a = nodes[Math.floor(Math.random() * nodes.length)]
      const b = nodes[Math.floor(Math.random() * nodes.length)]
      pulses.push({ a, b, t: 0, speed: 0.0035 + Math.random() * 0.004 })
    }

    function draw() {
      ctx.clearRect(0, 0, w, h)

      // faint connective lines near each node (nearest neighbours only, cheap pass)
      ctx.strokeStyle = 'rgba(245, 86, 20, 0.2)'
      ctx.lineWidth = 1
      for (let i = 0; i < nodes.length; i++) {
        for (let k = i + 1; k < Math.min(i + 5, nodes.length); k++) {
          const n1 = nodes[i], n2 = nodes[k]
          const d = Math.hypot(n1.x - n2.x, n1.y - n2.y)
          if (d < 160) {
            ctx.beginPath()
            ctx.moveTo(n1.x, n1.y)
            ctx.lineTo(n2.x, n2.y)
            ctx.stroke()
          }
        }
      }

      // nodes
      ctx.fillStyle = 'rgba(245, 86, 20, 0.2)'
      nodes.forEach((n) => {
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      })

      // pulses travelling along random a->b lines
      pulses.forEach((p) => {
        p.t += p.speed
        if (p.t >= 1) {
          p.t = 0
          p.a = nodes[Math.floor(Math.random() * nodes.length)]
          p.b = nodes[Math.floor(Math.random() * nodes.length)]
        }
        const x = p.a.x + (p.b.x - p.a.x) * p.t
        const y = p.a.y + (p.b.y - p.a.y) * p.t
        const grad = ctx.createRadialGradient(x, y, 0, x, y, 5)
        grad.addColorStop(0, 'rgba(245, 86, 20, 0.9)')
        grad.addColorStop(1, 'rgba(245, 86, 20, 0.1)')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(x, y, 5, 0, Math.PI * 2)
        ctx.fill()

        // faint line for the active pulse path
        ctx.strokeStyle = 'rgba(245, 86, 20, 0.15)'
        ctx.beginPath()
        ctx.moveTo(p.a.x, p.a.y)
        ctx.lineTo(p.b.x, p.b.y)
        ctx.stroke()
      })

      raf = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="pulse-grid-canvas" aria-hidden="true" />
}
