import React, {useState} from 'react'

function App() {
  const[counter,setCounter] =useState(0);

  function Inc(){
    setCounter(counter+1);
  }
  function Dec(){
    setCounter(counter-1);
  }
  function Reset(){
    setCounter(0);
  }
  return (
    <div>
      <h1>Counter: {counter}</h1>
      <button onClick={Inc}>Increase</button>
      <button onClick={Dec}>Decrease</button>
      <button onClick={Reset}>Reset</button>
    </div>
  )
}

export default App
