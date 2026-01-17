import { useState } from 'react'
import './App.css'

function App() {
  const [input, setInput] = useState('')
  const [result, setResult] = useState('')

  const handleBtnClick = (value) => {
    setInput((prev) => prev + value)
  }

  const clear = () => {
    setInput('')
    setResult('')
  }

  const deleteLast = () => {
    setInput(input.slice(0, -1))
  }

  const calculate = () => {
    try {
      // Basic validation to prevent executing dangerous code
      if (/[^0-9+\-*/(). ]/.test(input)) {
        // If it contains non-math characters, maybe treat as string length? 
        // Or just error. But let's assume if it has letters, it's a string, not math.
         setResult('Invalid Math')
         return
      }
      // eslint-disable-next-line no-eval
      const res = eval(input)
      setResult(String(res))
    } catch {
      setResult('Error')
    }
  }

  // String Operations
  const toUpperCase = () => {
    setResult(input.toUpperCase())
    setInput(input.toUpperCase())
  }

  const toLowerCase = () => {
    setResult(input.toLowerCase())
    setInput(input.toLowerCase())
  }

  const reverseString = () => {
    const rev = input.split('').reverse().join('')
    setResult(rev)
    setInput(rev)
  }

  const getLength = () => {
    setResult(`Length: ${input.length}`)
  }

  const trimString = () => {
    const trimmed = input.trim()
    setResult(trimmed)
    setInput(trimmed)
  }

  const concatenate = () => {
    const strToAdd = window.prompt("Enter string to concatenate:")
    if (strToAdd !== null) {
      const newStr = input + strToAdd
      setInput(newStr)
      setResult(newStr)
    }
  }

  return (
    <div className="calculator-container">
      <div className="display-screen">
        <input 
          className="input-text" 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="0" 
        />
        <div className="result-text">{result}</div>
      </div>

      <div className="btn-grid">
        <button className="btn btn-clear" onClick={clear}>AC</button>
        <button className="btn btn-clear" onClick={deleteLast}>DEL</button>
        <button className="btn btn-op" onClick={() => handleBtnClick('%')}>%</button>
        <button className="btn btn-op" onClick={() => handleBtnClick('/')}>/</button>

        <button className="btn" onClick={() => handleBtnClick('7')}>7</button>
        <button className="btn" onClick={() => handleBtnClick('8')}>8</button>
        <button className="btn" onClick={() => handleBtnClick('9')}>9</button>
        <button className="btn btn-op" onClick={() => handleBtnClick('*')}>*</button>

        <button className="btn" onClick={() => handleBtnClick('4')}>4</button>
        <button className="btn" onClick={() => handleBtnClick('5')}>5</button>
        <button className="btn" onClick={() => handleBtnClick('6')}>6</button>
        <button className="btn btn-op" onClick={() => handleBtnClick('-')}>-</button>

        <button className="btn" onClick={() => handleBtnClick('1')}>1</button>
        <button className="btn" onClick={() => handleBtnClick('2')}>2</button>
        <button className="btn" onClick={() => handleBtnClick('3')}>3</button>
        <button className="btn btn-op" onClick={() => handleBtnClick('+')}>+</button>

        <button className="btn" onClick={() => handleBtnClick('0')}>0</button>
        <button className="btn" onClick={() => handleBtnClick('.')}>.</button>
        <button className="btn btn-eq" onClick={calculate}>=</button>
      </div>

      <div className="string-ops-label">String Operations</div>
      <div className="string-grid">
        <button className="btn btn-str" onClick={toUpperCase}>UPPER</button>
        <button className="btn btn-str" onClick={toLowerCase}>lower</button>
        <button className="btn btn-str" onClick={reverseString}>Reverse</button>
        <button className="btn btn-str" onClick={getLength}>Length</button>
        <button className="btn btn-str" onClick={trimString}>Trim</button>
        <button className="btn btn-str" onClick={concatenate}>Concat</button>
      </div>
    </div>
  )
}

export default App
