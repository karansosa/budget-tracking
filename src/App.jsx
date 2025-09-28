import { useState } from 'react'
import './App.css' 
import HomePage from './screens/HomePage'

function App() {

  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth() + 1);

  return (
    <>
      <HomePage  year={year} month={month} setYear={setYear} setMonth={setMonth} />
    </>
  )
}

export default App
