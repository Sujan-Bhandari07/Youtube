import React from 'react'
import '../Pages/Video.css'
import Videoleft from '../components/Videoleft'
import Videoright from '../components/Videoright'
import { useParams } from 'react-router-dom'

const Video = () => {

  const{videoid,category} = useParams()
  return (
    <div className="video">
        <Videoleft videoid={videoid} />
        <Videoright  category={category}/>
    </div>
  )
}

export default Video