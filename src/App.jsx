import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount } from './redux/features/counterSlice'

const App = () => {

  const [num, setNum] = useState(5)
  const dispatch = useDispatch()
  const count = useSelector((state) => state.counter.value)

  return (
    <div className='deposit'>
      <h1>{count}</h1>

      <div>
        <button onClick={() => {
        dispatch(increment())
      }}>
        Increment
      </button>

      <button onClick={() => {
        dispatch(decrement())
      }}>
        Decrement
      </button>
      </div>

      <input 
      value={num}
      type="number" 
      onChange={(e)=>{
        setNum(e.target.value);
        
      }} />

      <button onClick={()=>{
        dispatch(incrementByAmount(Number(num)))
      }}>increment by Amount</button>
    </div>
  )
}

export default App
