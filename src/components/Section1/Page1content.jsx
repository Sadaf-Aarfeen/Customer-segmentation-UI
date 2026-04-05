import React from 'react'
import Leftcont from './Leftcont'
import Rightcont from './Rightcont'

const Page1content = (props) => {
  return (
    <div className='px-18 py-8 flex flex-row gap-30'>
        <Leftcont />
        <Rightcont users={props.users}/>
    </div>
  )
}

export default Page1content