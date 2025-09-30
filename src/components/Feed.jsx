import React, { useEffect, useState } from 'react'
import '../styles/Feed.css'
import thumbnail1 from '../assets/thumbnail1.png'
import { Link } from 'react-router-dom'
import { api_key, value_converter } from '../services/data'
import moment from 'moment'


function Cards({category}){
const [data, setData] = useState([])

const fetchdata = async () =>{
  const videourl = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${category}&key=${api_key}
`
await fetch(videourl).then(response => response.json()).then(data=>setData(data.items))
}

useEffect(() => {
  fetchdata()

  
}, [category])

  return(
  <>
   {data.map((item,index)=>{
      return(
<Link to={`/video/${item.snippet.categoryId}/${item.id}`}>
  <div className="cards">
   
  <img src={item.snippet.thumbnails.medium.url} alt="" className="thumbnail" />
  <div className="title">{item.snippet.title}</div>
  <div className="channelname">{item.snippet.channelTitle}</div>
  <div className="vt">
    <div className="views">{value_converter(item.statistics.viewCount)}</div>
    <div className="time">{moment(item.snippet.publishedAt).fromNow()}</div>
  </div>
  </div>

  </Link>
      )
    })}
  


  </>
  )
}




const Feed = ({category}) => {
  return (


<div className="feed">

<Cards category={category}  />

</div>

  )
}

export default Feed