import React, { useEffect, useRef } from 'react'

// Canvas-based animated neon blobs background
// - draws several moving blurred circles with additive blending
// - gentle, slow movement for a subtle cyberpunk vibe
// - stops animation when tab is hidden (saves CPU)

const rand = (min: number, max: number) => Math.random() * (max - min) + min

type Blob = {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  hue: number
  alpha: number
}

const Background: React.FC = () => {
  const ref = useRef<HTMLCanvasElement | null>(null)
  const rafRef = useRef<number | null>(null)
  const blobsRef = useRef<Blob[]>([])

  useEffect(() => {
    const canvas = ref.current!
    if (!canvas) return
    const ctx = canvas.getContext('2d')!

    let dpr = window.devicePixelRatio || 1

    const resize = () => {
      dpr = window.devicePixelRatio || 1
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // recreate blobs depending on width
      const count = Math.max(3, Math.round(window.innerWidth / 380))
      const blobs: Blob[] = []
      for (let i = 0; i < count; i++) {
        const hue = i % 2 === 0 ? rand(180, 200) : rand(320, 340) // cyan and magenta ranges
        blobs.push({
          x: rand(0, window.innerWidth),
          y: rand(0, window.innerHeight),
          r: rand(120, 320),
          vx: rand(-0.03, 0.03),
          vy: rand(-0.02, 0.02),
          hue,
          alpha: rand(0.06, 0.14)
        })
      }
      blobsRef.current = blobs
    }

    resize()
    window.addEventListener('resize', resize)

    let last = performance.now()
    const step = (t: number) => {
      const dt = (t - last) / 1000
      last = t

      const w = canvas.width / dpr
      const h = canvas.height / dpr

      // subtle clear with low alpha to create trailing effect
      ctx.clearRect(0, 0, w, h)

      // composite for additive glow
      ctx.globalCompositeOperation = 'lighter'

      for (const b of blobsRef.current) {
        // move
        b.x += b.vx * (40 + 20 * Math.sin(t / 5000)) * dt * 60
        b.y += b.vy * (30 + 10 * Math.cos(t / 4000)) * dt * 60

        // wrap
        if (b.x < -b.r) b.x = w + b.r
        if (b.x > w + b.r) b.x = -b.r
        if (b.y < -b.r) b.y = h + b.r
        if (b.y > h + b.r) b.y = -b.r

        // gradient
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r)
        const hue1 = b.hue
        const hue2 = (b.hue + 30) % 360
        g.addColorStop(0, `hsla(${hue1},100%,65%,${b.alpha})`)
        g.addColorStop(0.35, `hsla(${hue1},95%,55%,${b.alpha * 0.7})`)
        g.addColorStop(0.7, `hsla(${hue2},90%,45%,${b.alpha * 0.15})`)
        g.addColorStop(1, `hsla(${hue2},80%,30%,0)`)

        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // reset composite
      ctx.globalCompositeOperation = 'source-over'

      rafRef.current = requestAnimationFrame(step)
    }

    const onVisibility = () => {
      if (document.hidden) {
        if (rafRef.current) cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      } else {
        last = performance.now()
        if (!rafRef.current) rafRef.current = requestAnimationFrame(step)
      }
    }

    document.addEventListener('visibilitychange', onVisibility)
    rafRef.current = requestAnimationFrame(step)

    return () => {
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        filter: 'blur(20px) saturate(120%)',
        opacity: 0.9
      }}
    />
  )
}

export default Background
