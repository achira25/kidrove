import React, { useState } from 'react'
import s from './Faq.module.css'

const qs = [
  {
    q: 'Does my child need prior coding experience?',
    a: 'Zero. We start from scratch — the very first line of code. The only thing they need is a working laptop and some curiosity.',
  },
  {
    q: 'What does my child need to attend?',
    a: 'A laptop or desktop, stable internet, and that\'s it. All tools we use are free and run in the browser. We send a setup checklist a week before the workshop.',
  },
  {
    q: 'Are the sessions live or recorded?',
    a: 'Both. We run 3 live sessions a week (weekends + one weekday evening IST). Every session gets recorded and stays up for 7 days so nobody falls behind.',
  },
  {
    q: 'How small are the batches?',
    a: 'Max 20 kids per batch, with a TA alongside the main instructor. Your child will actually get help when they\'re stuck.',
  },
  {
    q: 'What if we want a refund?',
    a: 'Full refund within the first 5 days of the workshop, no questions asked. After that we don\'t do partial refunds but we\'ll sort out any genuine issues.',
  },
]

export default function Faq() {
  const [open, setOpen] = useState(null)

  return (
    <section className={s.wrap}>
      <div className={s.inner}>
        <div className={s.left}>
          <p className={s.tag}>got questions</p>
          <h2 className={s.title}>We probably<br />have answers.</h2>
          <p className={s.reach}>
            Still unsure? Email us at <a href="mailto:hello@kidrove.com">hello@kidrove.com</a>
          </p>
        </div>

        <div className={s.right}>
          {qs.map((x, i) => (
            <div key={i} className={`${s.item} ${open === i ? s.open : ''}`}>
              <button className={s.q} onClick={() => setOpen(open === i ? null : i)}>
                {x.q}
                <span>{open === i ? '−' : '+'}</span>
              </button>
              <div className={s.a}><p>{x.a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
