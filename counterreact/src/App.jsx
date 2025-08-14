import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(15)


  const increaseValue = () =>{  
    if(counter >=20){
      alert("Counter cannot exceed 20")
      return;
    }    
    counter = counter + 1;
    setCounter(counter)

  }

  const decreaseValue = () =>{
    if(counter <=0 ){
      alert("counter cannot less than 0")
      return;
    }
    counter = counter - 1;
    setCounter(counter)

  }


  return (
    <>
    <h1>Counter+-</h1>
    <h2>Default Value : {counter}</h2>

    <button
    onClick={increaseValue}
    >Increase {counter}</button>

    <br />

    <button
    onClick={decreaseValue}
    >Decrease {counter}</button>

    <p>footer : {counter}</p>
    </>
  )
}

export default App
