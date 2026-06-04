import { useState } from 'react'
import './App.css'

function App() {
  const [x, setX] = useState(1)
  const [clicks, setClicks] = useState(0)

  const handleClick = () => {
    const nextClicks = clicks + 1
    setClicks(nextClicks)
    if (nextClicks % 3 === 0) {
      setX((value) => value * 2)
    }
  }

  return (
    <>
      <section id="center">
        <div>
          <h1>x = {x}</h1>
        </div>
        <button type="button" className="counter" onClick={handleClick}>
          Click me
        </button>
      </section>
    </>
  )
}

export default App
