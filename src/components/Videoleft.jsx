import React, { useEffect, useState } from 'react'
import '../styles/Videoleft.css'
import like from '../assets/like.png'
import dislike from '../assets/dislike.png'
import share from '../assets/share.png'
import save from '../assets/save.png'
import video from '../assets/video.mp4'
import jack from '../assets/jack.png'
import userprofile from '../assets/user_profile.jpg'
import { api_key, value_converter } from '../services/data'
import moment from 'moment'
import { data, useParams } from 'react-router-dom'





const Videoleft = () => {
  const [apidata, setApidata] = useState(null)
  const [channeldata, setChanneldata] = useState(null)
  const [commentdata, setCommentdata] = useState([])

const {videoid}= useParams()




  const fetchvideodata = async () => {
    const vdurl = ` https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoid}&key=${api_key}`
    await fetch(vdurl).then(res => res.json()).then(data => setApidata(data.items[0]))
  }

  const otherdata = async () => {
    const channeldata_url = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apidata.snippet.channelId}&key=${api_key}`
    await fetch(channeldata_url).then(res => res.json()).then(data => setChanneldata(data.items[0]))

    const comment_url = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&maxResults=40&videoId=${videoid}&key=${api_key} `

    await fetch(comment_url).then(res => res.json()).then(data => setCommentdata(data.items))
  }

  useEffect(() => {
    fetchvideodata()

  }, [videoid])

  useEffect(() => {
    otherdata()




  }, [apidata])



  return (
    <div className="videoleft">
      {/* <video autoPlay loop controls={true} muted src={video}></video>
   */}
      <iframe
        src={`https://www.youtube.com/embed/${videoid}?autoplay=1`}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        // allow="autoplay; encrypted-media"
        allowFullScreen
      ></iframe>
      <div className="title">{apidata ? apidata.snippet.title : "title"}</div>

      <div className="info">
        <div className="infoleft">
          <div className="views">
            {apidata ? value_converter(apidata.statistics.viewCount) + " Views .  " : "16K"}
          </div>
          <div className="time">{apidata ? moment(apidata.snippet.publishedAt).fromNow() : "5 days ago"}</div>


        </div>
        <div className="inforight">
          <div className="like">
            <img src={like} className="likelogo"></img>
            <div className="likecount">{apidata ? value_converter(apidata.statistics.likeCount) : "10K"}</div>
          </div>
          <div className="dislike">
            <img src={dislike} className="dislikelogo"></img>
            <div className="dislikecount"></div>
          </div>
          <div className="share">
            <img src={share} className="sharelogo"></img>
            <p>Share</p>
          </div>
          <div className="save">
            <img src={save} className="savelogo"></img>
            <p>Save</p>
          </div>
        </div>

      </div>

      <hr />
      <div className="desc">
        <div className="descleft">
          <img src={channeldata ? channeldata.snippet.thumbnails.default.url : jack} alt="" />
          <div className="ns">
            <div className="name">{apidata ? apidata.snippet.channelTitle : "Sujan "}</div>
            <div className="subsc">{channeldata ? value_converter(channeldata.statistics.subscriberCount) : "1M"}  Subscribers</div>
          </div>
        </div>
        <div className="descright">
          <button className="subscribe">Subscribe</button>
        </div>


      </div>
      <div className="description">
        {apidata ? apidata.snippet.description.slice(0, 400) : "Description"}
      </div>
      <hr />
      <div className="commentsec">
        <div className="commentcount">{apidata ? value_converter(apidata.statistics.commentCount) : 100} Comment</div>

        {commentdata.map((item, id) => {
          return (
            <div  className="comments">
          <div   key={id} className="comment">
            <div className="top">

              <img src={ item ?item.snippet.topLevelComment.snippet.authorProfileImageUrl : userprofile} alt="" className="user" />
              <div className="commentuser">{item.snippet.topLevelComment.snippet.authorDisplayName}</div>
              <div className="time">1 day ago</div>
            </div>
            <div className="down">
              <div className="com">
                {item.snippet.topLevelComment.snippet.textDisplay}
              </div>
              <div className="ld">
                <div className="aa">
                  <img src={like} alt="" className="like" />
                  <div className="likec">{item.snippet.topLevelComment.snippet.likeCount}</div>
                </div>
                <div className="dislikex">
                  <img src={dislike} alt="" className="dislike" />
                  <div className="dislikec"></div>
                </div>
              </div>

            </div>
          </div>


        </div>
  
)
        })}
        
      </div>
    </div>

  )
}

export default Videoleft