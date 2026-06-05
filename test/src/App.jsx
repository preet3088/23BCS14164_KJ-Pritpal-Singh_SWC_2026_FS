import { useState } from 'react'
import './App.css'

function App() {
  const [inputs, setInputs] = useState([])
  const [index, setIndex] = useState(-1)
  const [draft, setDraft] = useState('')

  const handleUndo = () => {
    setIndex((current) => Math.max(-1, current - 1))
  }

  const handleRedo = () => {
    setIndex((current) => Math.min(inputs.length - 1, current + 1))
  }

  const handleAdd = (event) => {
    event.preventDefault()
    const trimmed = draft.trim()
    if (!trimmed) {
      return
    }

    setInputs((current) => {
      const nextInputs = current.slice(0, index + 1)
      nextInputs.push(trimmed)
      return nextInputs
    })
    setIndex((current) => current + 1)
    setDraft('')
  }

  const hasInputs = inputs.length > 0
  const currentValue = index >= 0 ? inputs[index] : 'No input yet'

  return (
    <section id="center">
      <div>
        <h1>{currentValue}</h1>
        <p>
          {hasInputs ? `Input ${index + 1} of ${inputs.length}` : 'Add your first input below.'}
        </p>
      </div>

      <form className="input-form" onSubmit={handleAdd}>
        <input
          className="text-input"
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Type an input"
          aria-label="Input text"
        />
        <button type="submit" className="counter">
          Add
        </button>
      </form>

      <div className="controls">
        <button type="button" className="counter" onClick={handleUndo} disabled={index <= 0}>
          Undo
        </button>
        <button
          type="button"
          className="counter"
          onClick={handleRedo}
          disabled={index >= inputs.length - 1}
        >
          Redo
        </button>
      </div>

    </section>
  )
}

export default App
