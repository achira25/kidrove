import React from 'react'
import s from './Details.module.css'

const info = [
  { icon: '👦', label: 'Age Group', val: '8–14 Years' },
  { icon: '📅', label: 'Duration', val: '4 Weeks' },
  { icon: '🌐', label: 'Mode', val: 'Online' },
  { icon: '💳', label: 'Fee', val: '₹2,999', highlight: true },
  { icon: '🚀', label: 'Starts On', val: '15 July 2026' },
]

export default function Details() {
  return (
    <section className={s.wrap}>
      <div className={s.inner}>
        <p className={s.tag}>the basics</p>
        <h2 className={s.title}>Workshop at a glance</h2>

        <div className={s.grid}>
          {info.map((x, i) => (
            <div key={i} className={`${s.box} ${x.highlight ? s.hl : ''}`}>
              <span className={s.icon}>{x.icon}</span>
              <span className={s.label}>{x.label}</span>
              <strong className={s.val}>{x.val}</strong>
            </div>
          ))}
        </div>

        <div className={s.note}>
          <div className={s.bar} />
          <p>All sessions are live. Replays are available for 7 days after each class. Everyone gets a certificate on finishing.</p>
        </div>
      </div>
    </section>
  )
}
