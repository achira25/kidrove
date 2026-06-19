import React from 'react'
import s from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={s.wrap}>
      <div className={s.inner}>
        <div>
          <span className={s.logo}>kid<em>rove</em></span>
          <p className={s.line}>Helping kids build the future.</p>
        </div>
        <div className={s.right}>
          <p>© 2026 KidRove</p>
          <p>
            <a href="mailto:hello@kidrove.com">hello@kidrove.com</a>
            <span> · </span>
            <a href="https://www.kidrove.com" target="_blank" rel="noreferrer">kidrove.com</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
