import React from 'react'
import Navbar from './components/Navbar'
import Home from './Pages/Home'
import { Routes, Route } from 'react-router-dom'
import Video from './Pages/Video'

const App = () => {
  return (
<div className="app">
  
<Navbar />
<Routes>
  <Route index path="/" element={<Home />}/>
  <Route path='/video/:category/:videoid' element={<Video />} />
</Routes>
  
</div>
  )
}

export default App