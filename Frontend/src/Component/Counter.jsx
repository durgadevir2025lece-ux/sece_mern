import React from 'react'
import { useState } from 'react';

const Counter = () => {
    const [count, setCount] = useState(0);
    const handleIncrement = () =>{
        setCount(count => count+1)
        setCount(count => count+1)
        setCount(count => count+1)
    }
    
    const handleReset = () =>{
        setCount(0)
    }
    const handleDecrement = () =>{
        setCount(count-1)
    }
  return (
    <div>
      <h1>Count Application</h1>
      <p>Count: {count}</p>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleReset}>Reset</button>
      <button onClick={handleDecrement}>Decrement</button>
    </div>
  )
}

export default Counter
