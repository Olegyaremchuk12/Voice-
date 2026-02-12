import { useState } from 'react'

import './App.css'
import Sound from './Components/Sound'
import Soundtwo from './Components/Soundtwo'

function App() {

  const proverkamicro = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({audio: true})
      alert("Доступ есть")
    } 
    
    catch (error) {
      alert("Доступа нет")
    }
  }


  return (
    <> 

    <div style={{padding:40}}>
      <button onClick={proverkamicro}>Проверить микро</button>

    </div>

    {/* <Sound></Sound> */}
    <Soundtwo></Soundtwo>
    
    </>
  )
}

export default App
