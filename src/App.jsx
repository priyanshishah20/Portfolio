import { useState } from 'react'
import Body from './components/Body'

function App() {

  return (
    <div className='bg-bg-light text-charcoal antialiased'>
      <div className='relative min-h-screen w-full flex flex-col overflow-x-hidden'>
        <Body />
      </div>
    </div>
  )
}

export default App
