import React from 'react'
import Card from './Components/Card'
const App = () => {
  return (
    <div className='parent'>
      
      <Card user='Hitesh' age={20} img='https://images.unsplash.com/photo-1756206872785-530eca212ee2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDJ8Q0R3dXdYSkFiRXd8fGVufDB8fHx8fA%3D%3D'/>
      <Card user='Ritesh' age={20} img='https://images.unsplash.com/photo-1768475965443-800a23634f0c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDQwfENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D' />
    </div>
    
  
  )
}

export default App
