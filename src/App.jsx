import React from 'react'
import Navbar from './Components/navbar/Navbar'
import Middle from './Components/Middle/Middle'
import Body from './Components/body/Body'
import "./app.css"
const App = () => {
  return (
    <div className='frame'>
        <Navbar/>
        <Middle/>
        <Body/>
    </div>
  )
}

export default App