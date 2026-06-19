import React, { useState } from 'react'
import s from './EnrollForm.module.css'

const baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000'

function check(f) {
  const err = {}
  if (!f.name.trim() || f.name.trim().length < 2) err.name = 'Need a proper name here'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) err.email = 'That email doesn\'t look right'
  if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\s/g, ''))) err.phone = 'Enter a valid 10-digit number'
  return err
}

export default function EnrollForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [errs, setErrs] = useState({})
  const [touched, setTouched] = useState({})
  const [state, setState] = useState('idle')
  const [serverMsg, setServerMsg] = useState('')

  const onChange = (e) => {
    const updated = { ...form, [e.target.name]: e.target.value }
    setForm(updated)
    if (touched[e.target.name]) {
      setErrs(prev => ({ ...prev, [e.target.name]: check(updated)[e.target.name] }))
    }
  }

  const onBlur = (e) => {
    setTouched(prev => ({ ...prev, [e.target.name]: true }))
    setErrs(prev => ({ ...prev, [e.target.name]: check(form)[e.target.name] }))
  }

  const submit = async (e) => {
    e.preventDefault()
    const allTouched = { name: true, email: true, phone: true }
    setTouched(allTouched)
    const problems = check(form)
    setErrs(problems)
    if (Object.keys(problems).length) return

    setState('loading')
    setServerMsg('')

    try {
      const res = await fetch(`${baseUrl}/api/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setState('done')
        setForm({ name: '', email: '', phone: '' })
        setTouched({})
        setErrs({})
      } else {
        setServerMsg(data.message || 'Something went wrong, try again')
        setState('err')
      }
    } catch {
      setServerMsg('Server unreachable. Try again in a bit.')
      setState('err')
    }
  }

  return (
    <section className={s.wrap} id="enroll">
      <div className={s.inner}>
        <div className={s.left}>
          <p className={s.tag}>seats are limited</p>
          <h2 className={s.title}>Reserve your<br />kid's spot.</h2>
          <p className={s.desc}>
            Fill this in and we'll reach out within 24 hours with 
            payment details and everything else you need.
          </p>
          <div className={s.checks}>
            <p>✅ 5-day money-back guarantee</p>
            <p>🔒 We don't sell your info. Ever.</p>
            <p>🎓 Certificate on completion</p>
          </div>
        </div>

        <div className={s.formBox}>
          {state === 'done' ? (
            <div className={s.success}>
              <p className={s.successIcon}>🎉</p>
              <h3>You're registered!</h3>
              <p>We'll be in touch within 24 hours. Get your kid hyped.</p>
              <button onClick={() => setState('idle')}>Submit another</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h3 className={s.formHead}>Enquire — it's free</h3>

              <div className={s.field}>
                <label htmlFor="name">Full Name</label>
                <input
                  id="name" name="name" type="text"
                  placeholder="e.g. Arjun Mehta"
                  value={form.name}
                  onChange={onChange}
                  onBlur={onBlur}
                  className={errs.name && touched.name ? s.bad : ''}
                />
                {errs.name && touched.name && <span>{errs.name}</span>}
              </div>

              <div className={s.field}>
                <label htmlFor="email">Parent's Email</label>
                <input
                  id="email" name="email" type="email"
                  placeholder="e.g. parent@gmail.com"
                  value={form.email}
                  onChange={onChange}
                  onBlur={onBlur}
                  className={errs.email && touched.email ? s.bad : ''}
                />
                {errs.email && touched.email && <span>{errs.email}</span>}
              </div>

              <div className={s.field}>
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone" name="phone" type="tel"
                  placeholder="e.g. 9876543210"
                  value={form.phone}
                  onChange={onChange}
                  onBlur={onBlur}
                  className={errs.phone && touched.phone ? s.bad : ''}
                />
                {errs.phone && touched.phone && <span>{errs.phone}</span>}
              </div>

              {serverMsg && <p className={s.serverErr}>{serverMsg}</p>}

              <button type="submit" disabled={state === 'loading'} className={s.btn}>
                {state === 'loading'
                  ? <><span className={s.spinner} /> Sending...</>
                  : 'Send Enquiry →'
                }
              </button>

              <p className={s.fine}>By submitting you're ok with us contacting you about this workshop.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
