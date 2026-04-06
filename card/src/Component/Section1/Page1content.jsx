import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const page1content = (props) => {
  
  return (
    <div className='pb-16 pt-6  flex items-center gap-10 h-[90vh] bg-white px-18'>
      <Leftcontent />
      <Rightcontent users={props.users}/>
    </div>
  )
}

export default page1content
