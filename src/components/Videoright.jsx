import React, { useEffect, useState } from 'react'
import '../styles/Videoright.css'
import thumbnail8 from '../assets/thumbnail8.png'
import { api_key, value_converter } from '../services/data'
import { data, Link } from 'react-router-dom'




const Videoright = ({category}) => {
  const [apidata,setapidata] = useState([])

  const fetchdata = ( )=>{
const recomurl = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${category}&key=${api_key}`
fetch(recomurl).then(res => res.json()).then(data=> setapidata(data.items))
  }

  useEffect(() => {
fetchdata()
  }, [])
  
  return (

<div className="videoright">
  {apidata.map((items,id)=>{
return(
  <Link to={`/video/${items.snippet.categoryId}/${items.id}`}>
  <div key={id} className="recomcard">
  <img src={items.snippet.thumbnails.medium.url} alt="" />
  <div className="recomside">
    <div className="title">{items.snippet.title}</div>
    <div className="nv">
      <div className="name">{items.snippet.channelTitle}</div>
      <div className="views">{value_converter(items.statistics.viewCount)} .Views</div>
    </div>
  </div>
</div>
  </Link>
)
  })}

</div>
  )
}

export default Videoright