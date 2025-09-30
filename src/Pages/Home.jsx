import React, { useState } from 'react'
import '../Pages/Home.css'
import Sidebar from '../components/Sidebar'
import Feed from '../components/Feed'



const Home = () => {
  const[category,setCategory]= useState(0)

  return (
<div className="home">
    <Sidebar category={category} setCategory={setCategory} />
    <Feed category={category}/>
</div>
  )
}

export default Home