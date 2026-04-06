import React from 'react'

const Card = () => {
  return (
    <div>
      <div className='card'>
        <img src='https://static.vecteezy.com/system/resources/thumbnails/019/136/322/small_2x/amazon-logo-amazon-icon-free-free-vector.jpg'></img>
        <img src='https://www.shutterstock.com/image-vector/premium-bookmark-icon-logo-line-600nw-750782938.jpg'></img>
        <div>
          <div className='Top'>
          <h3>Amazon <span>5 days ago</span></h3>
          <h3>Seniour UI/UX Designer</h3>
          <div className='center'>
            <h4>Part Time</h4>
            <h4>Senior Level</h4>
          </div>
         </div>
        </div>
        <br></br>
        <br></br>
        <br></br>
        <hr></hr>
            <div className='Bottom'>
              <h3>$120/hr</h3>
              <span>Mumbai, India</span>
              <button>Applay Now</button>  
        </div>
      </div>
    </div>
  
  )
}

export default Card
