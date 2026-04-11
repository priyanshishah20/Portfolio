import React, { lazy, Suspense } from 'react'
import Header from './Header'
import Hero from './Hero'
const Skills = lazy(() => import('./Skills'));
const Experience = lazy(() => import('./Experience'));
const Projects = lazy(() => import('./Projects'));
const Contact = lazy(() => import('./Contact'));
const Footer = lazy(() => import('./Footer'));

const Body = () => {
  return (
    <>
      <Header />
      <div className='relative w-full'>
        <Hero />

        <Suspense fallback={<div className='text-center'>Loading...</div>}>
          <Skills />
        </Suspense>
        <Suspense fallback={<div className='text-center'>Loading...</div>}>
          <Experience />
        </Suspense>
        <Suspense fallback={<div className='text-center'>Loading...</div>}>
          <Projects />
        </Suspense>
        <Suspense fallback={<div className='text-center'>Loading...</div>}>
          <Contact />
        </Suspense>
        <Suspense fallback={<div className='text-center'>Loading...</div>}>
          <Footer />
        </Suspense>
      </div>
    </>
  )
}

export default Body