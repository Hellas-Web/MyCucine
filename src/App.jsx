import { useState } from 'react'
import Card from './Card'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ padding: 40, fontFamily: 'sans-serif' }}>
      <h1>Hello Mycucine site test</h1>
      <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
      <Card title="First card" />
    </div>
  )
}

export default App