import React from 'react'
import s from './Marquee.module.css'

const tags = ['🤖 AI & Robotics', '⚡ Ages 8–14', '🗓 15 July 2026', '💻 Online', '🧠 Real Projects', '🏆 Certificate', '👾 Python + AI', '🚀 4 Weeks']
const repeated = [...tags, ...tags]

export default function Marquee() {
  return (
    <div className={s.wrap}>
      <div className={s.track}>
        {repeated.map((t, i) => (
          <span key={i} className={s.tag}>{t}<em>·</em></span>
        ))}
      </div>
    </div>
  )
}
