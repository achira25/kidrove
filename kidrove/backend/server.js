const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()
const port = process.env.PORT || 5000

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000' }))
app.use(express.json())

let Enquiry = null

if (process.env.MONGO_URI) {
  const mongoose = require('mongoose')
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('mongo connected'))
    .catch(e => console.warn('mongo failed:', e.message))

  Enquiry = mongoose.model('Enquiry', new mongoose.Schema({
    name:  { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
  }, { timestamps: true }))
}

function validate({ name, email, phone }) {
  if (!name || name.trim().length < 2) return 'Name is too short'
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Invalid email'
  if (!phone || !/^[6-9]\d{9}$/.test(phone.replace(/\s/g, ''))) return 'Invalid phone number'
  return null
}

app.get('/', (req, res) => res.json({ ok: true }))

app.post('/api/enquiry', async (req, res) => {
  const err = validate(req.body)
  if (err) return res.status(400).json({ success: false, message: err })

  const { name, email, phone } = req.body

  try {
    if (Enquiry) {
      await new Enquiry({ name, email, phone }).save()
    } else {
      console.log('enquiry (no db):', { name, email, phone })
    }
    res.status(201).json({ success: true, message: 'Got it! We\'ll reach out within 24 hours.' })
  } catch (e) {
    console.error(e)
    res.status(500).json({ success: false, message: 'Something broke on our end, try again.' })
  }
})

app.listen(port, () => console.log(`running on ${port}`))
