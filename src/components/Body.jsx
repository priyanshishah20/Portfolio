import React from 'react'
import Header from './Header'
import Hero from './Hero'
import Skills from './Skills'
import Experience from './Experience'
import Projects from './Projects'
import Contact from './Contact'
import Footer from './Footer'

const Body = () => {
  return (
    <>
    <Header />
    <div className='relative w-full'>
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </div>
    </>
  )
}

export default Body