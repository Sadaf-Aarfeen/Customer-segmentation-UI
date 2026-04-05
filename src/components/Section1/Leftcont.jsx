import React from 'react'
import Arrow from './Arrow'
import Herotxt from './Herotxt'

const Leftcont = () => {
  return (
    <div className='w-1/3 flex flex-col'>
        <Herotxt />
        <Arrow />
    </div>
  )
}

export default Leftcont