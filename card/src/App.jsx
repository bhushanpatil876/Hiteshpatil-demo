import React from 'react'
import Section1 from './Component/Section1/Section1'
import Section2 from './Component/Section2/Section2'
import image from "./image.png";

const App = () => {
  const users = [
    {
      img: image,
      intro:'',
      color:'red',
       tag:'Satisfied'
      },
    {
      img:'https://images.pexels.com/photos/4491469/pexels-photo-4491469.jpeg',
      intro:'',
      color:'blue',
       tag:'Profession'
      },
      
    {
      img:'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Z2lybHxlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      color:'lightseagreen',
       tag:'Underworker'
      },
      {
      img:'https://plus.unsplash.com/premium_photo-1668319914124-57301e0a1850?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Z2lybHxlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      color:'orange',
       tag:'Daily routine'
      },
    
  ]
  return (
    <div>
      <Section1 users={users}/>
      <Section2/>
    </div>
  )
}

export default App



