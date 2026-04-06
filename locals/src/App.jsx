import React from 'react'

const App = () => {
  const user = {
    username: 'Hitesh',
    age: 20,
    city: 'Hirapur'
  }
  localStorage.setItem('user', JSON.stringify(user))
  const usera = JSON.parse(localStorage.getItem('user'))
  console.log(usera);
  return (
    <div>
      Hitesh Student
    </div>
  )
}

export default App
