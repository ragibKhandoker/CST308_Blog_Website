import { useEffect, useRef } from 'react'

// A small snake that follows the mouse. The normal cursor stays, so links are easy to click.
// It fades away when the mouse stops. Phones and visitors who turned off animations do not get it.
const JOINTS = 30 // length of the snake
const GAP = 6 // pixels between joints
const THICKNESS = 11
const REST_AFTER = 900 // milliseconds without movement before it fades

// Thin neck, full body, pointed tail. t goes from 0 (head) to 1 (tail).
const widthAt = (t) => THICKNESS * (t < 0.12 ? 0.72 + t * 2.3 : Math.pow(1 - (t - 0.12) / 0.88, 0.7))

export default function SnakeCursor() {
  const ref = useRef(null)

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = ref.current
    const pen = canvas.getContext('2d')
    const mouse = { x: 0, y: 0 }
    let joints = null
    let frame = 0
    let last = 0
    let movedAt = 0
    let wave = 0
    let speed = 0
    let opacity = 0

    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 2)
      canvas.width = innerWidth * ratio
      canvas.height = innerHeight * ratio
      pen.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const draw = (now) => {
      const step = Math.min(3, Math.max(0.2, (now - last) / 16.7)) // same speed on 60 Hz and 144 Hz screens
      last = now
      const head = joints[0]
      const before = { ...head }
      const follow = 1 - Math.pow(0.72, step)
      // The head stops just below the cursor, so it never covers what you point at.
      head.x += (mouse.x + 13 - head.x) * follow
      head.y += (mouse.y + 17 - head.y) * follow
      const moved = Math.hypot(head.x - before.x, head.y - before.y)
      speed += (Math.min(1, moved / step / 7) - speed) * 0.15 * step
      wave += moved * 0.05
      for (let i = 1; i < JOINTS; i++) {
        const [a, b] = [joints[i - 1], joints[i]]
        const distance = Math.hypot(b.x - a.x, b.y - a.y) || 1
        if (distance > GAP) {
          b.x = a.x + ((b.x - a.x) / distance) * GAP
          b.y = a.y + ((b.y - a.y) / distance) * GAP
        }
      }

      const resting = now - movedAt > REST_AFTER
      opacity = Math.min(1, Math.max(0, opacity + (resting ? -0.045 : 0.12) * step))
      canvas.style.opacity = opacity
      pen.clearRect(0, 0, innerWidth, innerHeight)
      if (opacity === 0) {
        frame = 0
        return
      }

      // Bend the body from side to side.
      const body = joints.map((joint, i) => {
        const [a, b] = [joints[Math.max(0, i - 1)], joints[Math.min(JOINTS - 1, i + 1)]]
        const length = Math.hypot(a.x - b.x, a.y - b.y) || 1
        const bend = Math.sin(wave - i * 0.5) * 7 * speed * Math.min(1, i / 7)
        return { x: joint.x + (-(a.y - b.y) / length) * bend, y: joint.y + ((a.x - b.x) / length) * bend }
      })
      const line = (extra, colour) => {
        pen.strokeStyle = colour
        for (let i = JOINTS - 1; i > 0; i--) {
          pen.lineWidth = Math.max(0.5, widthAt(i / (JOINTS - 1))) + extra
          pen.beginPath()
          pen.moveTo(body[i].x, body[i].y)
          pen.lineTo(body[i - 1].x, body[i - 1].y)
          pen.stroke()
        }
      }
      pen.lineCap = 'round'
      line(2, '#14534f')
      line(0, '#2f9a94')
      pen.fillStyle = '#a5e0db'
      for (let i = 4; i < JOINTS - 5; i += 3) {
        pen.beginPath()
        pen.arc(body[i].x, body[i].y, widthAt(i / (JOINTS - 1)) * 0.2, 0, 7)
        pen.fill()
      }

      // Head, eyes and tongue, turned the way the snake is going.
      pen.save()
      pen.translate(body[0].x, body[0].y)
      pen.rotate(Math.atan2(joints[0].y - joints[3].y, joints[0].x - joints[3].x))
      if (now % 1100 < 260) {
        pen.strokeStyle = '#d4573f'
        pen.lineWidth = 1.4
        pen.beginPath()
        pen.moveTo(8, 0)
        pen.lineTo(14, 0)
        pen.lineTo(17, -2.5)
        pen.moveTo(14, 0)
        pen.lineTo(17, 2.5)
        pen.stroke()
      }
      pen.fillStyle = '#2f9a94'
      pen.strokeStyle = '#14534f'
      pen.lineWidth = 1
      pen.beginPath()
      pen.ellipse(1, 0, 9, 6.6, 0, 0, 7)
      pen.fill()
      pen.stroke()
      for (const side of [-1, 1]) {
        pen.fillStyle = '#fff'
        pen.beginPath()
        pen.arc(3.6, side * 3.4, 2, 0, 7)
        pen.fill()
        pen.fillStyle = '#12233f'
        pen.beginPath()
        pen.arc(4.2, side * 3.4, 1, 0, 7)
        pen.fill()
      }
      pen.restore()
      frame = requestAnimationFrame(draw)
    }

    const move = (event) => {
      if (event.pointerType !== 'mouse') return
      mouse.x = event.clientX
      mouse.y = event.clientY
      movedAt = performance.now()
      if (!frame) {
        // Start again beside the cursor, with the body behind it.
        joints = Array.from({ length: JOINTS }, () => ({ x: mouse.x + 13, y: mouse.y + 17 }))
        last = movedAt
        frame = requestAnimationFrame(draw)
      }
    }
    const leave = () => (movedAt = 0)

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-0 print:hidden" />
}
