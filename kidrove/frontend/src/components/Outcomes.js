import React, { useState } from 'react'
import s from './Outcomes.module.css'

const items = [
  {
    n: '01',
    title: 'Build a working AI chatbot',
    body: 'Not a toy — a real one they coded themselves in Python. They leave with something they can actually show their friends.',
  },
  {
    n: '02',
    title: 'Understand how robots make decisions',
    body: 'Sensors, logic, actuators — the actual mechanics behind every robot. No hand-waving, no "magic happens here".',
  },
  {
    n: '03',
    title: 'Write Python from scratch',
    body: 'We start from print("hello") and end at machine learning basics. Real code, real terminal, real pride when it runs.',
  },
  {
    n: '04',
    title: 'Design and prototype an automation',
    body: 'Kids pick a real problem — at home, school, anywhere — and build an automated solution for it.',
  },
  {
    n: '05',
    title: 'Present their project on demo day',
    body: 'Last session is a live demo day. Kids pitch what they built. It teaches communication alongside the technical stuff.',
  },
  {
    n: '06',
    title: 'Think in systems and steps',
    body: 'Computational thinking — breaking hard problems into small ones — is a skill that helps in every subject, not just CS.',
  },
]

export default function Outcomes() {
  const [open, setOpen] = useState(null)
  const toggle = (i) => setOpen(open === i ? null : i)

  return (
    <section className={s.wrap}>
      <div className={s.inner}>
        <p className={s.tag}>by the end of week 4</p>
        <h2 className={s.title}>What your kid will actually be able to do</h2>

        <div className={s.list}>
          {items.map((x, i) => (
            <div key={i} className={`${s.row} ${open === i ? s.open : ''}`} onClick={() => toggle(i)}>
              <div className={s.top}>
                <span className={s.num}>{x.n}</span>
                <h3 className={s.itemTitle}>{x.title}</h3>
                <span className={s.plus}>{open === i ? '−' : '+'}</span>
              </div>
              <div className={s.body}>
                <p>{x.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
