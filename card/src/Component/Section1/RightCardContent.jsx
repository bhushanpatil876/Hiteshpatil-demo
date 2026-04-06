import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
        <h2 className="bg-white text-xl font-bold rounded-full h-12 w-12 flex justify-center items-center">
        {props.id+1}
      </h2>
        <div>
        <p className="text-l text-shadow-2xs leading-relaxed text-white mb-8">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. 
          Aspernatur ex accusamus nisi laboriosam laudantium autem.
        </p>
        <div className="flex justify-between">
          <button style={{backgroundColor:props.color}} className="bg-blue-600 text-white font-medium px-5 py-2 rounded-full hover:bg-gray-400 transition">{props.tag}</button>
          <button className="bg-blue-600 text-black font-medium px-5 py-2 rounded-full hover:bg-gray-400 transition"></button>
        </div>
    </div>
</div>
      
  )
}

export default RightCardContent
