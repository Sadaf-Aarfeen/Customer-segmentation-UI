import React from 'react'
import Rightcard from './Rightcard'

const Rightcont = (props) => {
  return (
    <div id='right' className='w-3/3 flex gap-12 flex-nowrap shrink-0 mb-12 overflow-x-auto'>
        {props.users.map(function(elem, index){
          return <Rightcard key={index} id={index} img={elem.img} tag={elem.tag} intro={elem.intro}/>
        })}
    </div>
  )
}

export default Rightcont