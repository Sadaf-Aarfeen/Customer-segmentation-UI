import React from 'react'
import Section1 from './components/Section1/Section1'

const App = () => {

  const users = [
    {
      img:'https://i.pinimg.com/1200x/6a/80/01/6a80014bb431ca0153b90639917a5c77.jpg',
      intro:'',
      tag:'Satisfied'
    },
    {
      img:'https://i.pinimg.com/736x/6f/c3/83/6fc383b3d9a28795b28b59cdcc6187a3.jpg',
      intro:'',
      tag:'Underserved'
    },
    {
      img:'https://i.pinimg.com/1200x/fd/59/fe/fd59fe96408a14ab57e9c9b6ed3fe17a.jpg',
      intro:'',
      tag:'Underbanked'
    },
    {
      img:'https://i.pinimg.com/736x/89/08/89/89088922343987f57a2322baab48e0de.jpg',
      intro:'',
      tag:'Satisfied'
    },
    {
      img:'https://i.pinimg.com/736x/fa/46/dd/fa46ddafa1c73217fcba1b2a554509f4.jpg',
      intro:'',
      tag:'Underserved'
    },
    {
      img:'https://i.pinimg.com/1200x/80/d0/ba/80d0bad22d6035e079648f7890874edb.jpg',
      intro:'',
      tag:'Satisfied'
    },
    {
      img:'https://i.pinimg.com/736x/41/e7/90/41e790139d664330b20c51f898acbc84.jpg',
      intro:'',
      tag:'Underbanked'
    }
  ] 

  return (
    <div>
      <Section1 users={users}/>
    </div>
  )
}

export default App