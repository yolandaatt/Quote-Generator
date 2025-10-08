import { useState } from 'react'
import './App.css'

function App() {
  const [quote, setQuote] = useState('')
  const [author, setAuthor] = useState('')

  const fetchQuote = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/quote')

      const data = await response.json()
      if(data.length > 0) {
        setQuote(data[0].quote)
        setAuthor(data[0].author)
      }
    } catch {
      console.error('Error fetching quote:')
    }
  }

   return (
    <div className='container'>
      <div className='h1-container'>
        <h1>Welcome to Quote Generator</h1>
      </div>
      <div className='p-container'>
        <p>Click button below to see an inspiring quote for today!</p>
      </div>
      <div className='quote-container'>
        {quote && (
          <div key={quote} className='quote-box'>
            <p className='quote-text'>"{quote}"</p>
            <p className='quote-author'>-{author}</p>
          </div>
        )}
      </div>
      <div className='btn-container'>
        <div>
        <button onClick={fetchQuote}>Generate Quote</button>
      </div>
    </div>
  </div>
    
  )
}

export default App
