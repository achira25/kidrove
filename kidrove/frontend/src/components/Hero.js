import React, { useEffect, useRef } from 'react'
import s from './Hero.module.css'

export default function Hero() {
  const glow = useRef(null)

  useEffect(() => {
    const move = (e) => {
      if (!glow.current) return
      const x = (e.clientX / window.innerWidth - 0.5) * 40
      const y = (e.clientY / window.innerHeight - 0.5) * 40
      glow.current.style.transform = `translate(${x}px, ${y}px)`
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  const goToForm = () => document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className={s.wrap}>
      <div className={s.glow} ref={glow} />

      <nav className={s.nav}>
        <span className={s.logo}>kid<em>rove</em></span>
        <button className={s.navBtn} onClick={goToForm}>Enroll Now ↗</button>
      </nav>

      <div className={s.body}>
        <div className={s.left}>
          <div className={s.pill}>
            <span className={s.dot} />
            Summer 2026 &nbsp;·&nbsp; Online &nbsp;·&nbsp; Ages 8–14
          </div>

          <h1 className={s.heading}>
            <span>AI &</span>
            <span className={s.yellow}>Robotics</span>
            <span>Workshop.</span>
          </h1>

          <p className={s.sub}>
            Four weeks. Real projects. Kids go from "what's code?" 
            to building their own AI — and actually understanding it.
          </p>

          <div className={s.row}>
            <button className={s.cta} onClick={goToForm}>
              Grab a Seat <span>→</span>
            </button>
            <div className={s.fee}>
              <strong>₹2,999</strong>
              <span>total, no hidden charges</span>
            </div>
          </div>
        </div>

        <div className={s.right}>
          <div className={s.card} style={{ '--r': '-3deg', '--t': '30px', '--l': '0px' }}>
            <span>🤖</span>
            <p>Build a real working AI — not a toy demo</p>
          </div>
          <div className={s.card} style={{ '--r': '4deg', '--t': '160px', '--l': '140px', background: 'var(--y)', color: 'var(--bg)' }}>
            <span>🗓</span>
            <p>Starts <strong>15 July 2026</strong></p>
          </div>
          <div className={s.card} style={{ '--r': '-1deg', '--t': '300px', '--l': '20px', borderColor: 'rgba(77,255,195,0.2)', color: 'var(--teal)' }}>
            <span>⏱</span>
            <p>4 weeks · live sessions + replays</p>
          </div>
        </div>
      </div>

      <p className={s.scroll}><span /> scroll</p>
    </section>
  )
}
