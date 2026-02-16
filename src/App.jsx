import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import EventListingHomepage from './pages/EventListingHomepage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <EventHomePage /> */}
      <EventListingHomepage />
    </>
  )
}

export default App
