import React from 'react'
import './App.css'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Details from './components/Details'
import Outcomes from './components/Outcomes'
import Faq from './components/Faq'
import EnrollForm from './components/EnrollForm'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Hero />
      <Marquee />
      <Details />
      <Outcomes />
      <Faq />
      <EnrollForm />
      <Footer />
    </>
  )
}
