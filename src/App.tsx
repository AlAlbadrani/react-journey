import {useState} from 'react'

function App() {
  
  const [count, setCount] = useState(0)

  const [name, setName] = useState("Type your name")
  
  return (
    <div>
      <h2>Hello {name}!</h2>
      <h1>Counter: {count}</h1>
      <button onClick= {() => setCount(count +1)}>Increment</button>
      <button onClick= {() => setCount(count -1)}>Decrement</button>
      <button onClick= {() => setCount(0)}>Reset</button>
      <input type = "text" onChange={(e) => setName(e.target.value)} placeholder='Type your name' />
    </div>
  )
}

export default App