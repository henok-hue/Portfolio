import { useState } from 'react'
import React, { useRef} from "react";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Login from './api'
import Home from './Home';
import About from './About';
import Qualification from './qualification';
import Projects from '../projects';
import Contact from './contact';
function App() {
   const [renderCount, setRenderCount] = useState(0);
  const counterRef = useRef(0); // Mutable counter stored in ref
  const incrementRef = () => {
    counterRef.current += 1; // Update ref value
    console.log("CounterRef:", counterRef.current);
}
  return (
    <>
<Home />
<About />

<Projects />
    </>
  )
}

export default App
