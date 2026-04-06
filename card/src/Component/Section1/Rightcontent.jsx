import React from 'react'
import Rightcard from './Rightcard'

const Rightcontent = (props) => {
  console.log(props);
  return (
    <div id='right' className='h-full p-6 rounded-4xl flex overflow-auto flex-nowrap gap-10 w-2/3'>
        {props.users.map(function(elem,idx){
          return <Rightcard key={idx} color={elem.color} id={idx} img={elem.img} tag={elem.tag}/>


        })}
    </div>
  )
}

export default Rightcontent
