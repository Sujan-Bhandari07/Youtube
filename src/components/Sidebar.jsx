import React from 'react'
import '../styles/Sidebar.css'
import automobiles from '../assets/automobiles.png'
import blogs from '../assets/blogs.png'
import entertainment from '../assets/entertainment.png'
import game_icon from '../assets/game_icon.png'
import sports from '../assets/sports.png'
import news from '../assets/news.png'
import music from '../assets/music.png'
import home from '../assets/home.png'
import megan from '../assets/megan.png'
import tech from '../assets/tech.png'

const Sidebar = ({category,setCategory}) => {
  return (
<div className="sidebar">
  <div className="sideup">
    <div className={`sidediv ${ category === 0 ? "acive" : ""}`} onClick={(e)=> setCategory(0)}>
      <img src={home} alt="" />
      <div className="category ">Home</div>
    </div>
    <div className={`sidediv ${ category === 20 ? "acive" : ""}`} onClick={(e)=> setCategory(20)}>
      <img src={game_icon}alt="" />
      <div className="category">Gaming</div>
    </div>
    <div className={`sidediv ${ category === 2? "acive" : ""}`} onClick={(e)=> setCategory(2)}>
      <img src={automobiles} alt="" />
      <div className="category">Automobile</div>
      </div>
    <div className={`sidediv ${ category === 17 ? "acive" : ""}`} onClick={(e)=> setCategory(17)}>
      <img src={sports} alt="" />
      <div className="category">Sports</div>
    </div>
    <div className={`sidediv ${ category === 24? "acive" : ""}`} onClick={(e)=> setCategory(24)}>
      <img src={entertainment} alt="" />
      <div className="category">Entertainment</div>
    </div>
    <div className={`sidediv ${ category === 28? "acive" : ""}`} onClick={(e)=> setCategory(28)}>
      <img src={tech} alt="" />
      <div className="category">Technology</div>
    </div>
    <div className={`sidediv ${ category === 10? "acive" : ""}`} onClick={(e)=> setCategory(10)}>
      <img src={music} alt="" />
      <div className="category">Music</div>
    </div>
    <div className={`sidediv ${ category === 22? "acive" : ""}`} onClick={(e)=> setCategory(22)}>
      <img src={blogs} alt="" />
      <div className="category">Blogs</div>
    </div>
    <div className={`sidediv ${ category === 25? "acive" : ""}`} onClick={(e)=> setCategory(25)}>
      <img src={news} alt="" />
      <div className="category">News</div>
    </div>
    <hr />
  </div>
  <div className="sidedown">
    <p>SUBSCRIBED</p>

    <div className="subscribed">
      <div className="subs">
        <img src={megan} alt="" />
        <p>Pewdipie</p>
      </div>
      <div className="subs">
        <img src={megan} alt="" />
        <p>Mr beast</p>
      </div>
      <div className="subs">
        <img src={megan} alt="" />
        <p>Justin</p>
      </div>
      <div className="subs">
        <img src={megan} alt="" />
        <p>5-Minute Craft</p>
      </div>
      <div className="subs">
        <img src={megan} alt="" />
        <p>Nas Daily</p>
      </div>
    </div>
  </div>

</div>
  )
}

export default Sidebar