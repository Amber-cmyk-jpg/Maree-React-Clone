import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import "./App.css";
import FloatingButtons from "./components/FloatingButtons";
import Loader from './Loader.jsx'
import Header from './Header.jsx'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {loading ? <Loader /> : (
        <>
          <Navbar />
          <Header />
          <FloatingButtons />
        </>
      )}
    </>
  )
}

export default App;
