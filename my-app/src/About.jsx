import Profile from './assets/MyFile12_15_2025_5_16_18_PM.png'
import "./about.css"
function About() {


  return (
    <>
    
    
      <p className="about-me" >About Me</p>

<div id="About" className="about-sec" >

<img src={Profile} className="abt-profile-pic" alt='profile-pic' /> 


  
<div className='abouts'>
<div className="my-discription">
<h2>My Introduction</h2>
  <p className="abt-title">About Me</p>
  <p className="bout">Self-taught and highly motivated Video Editor with 
    a strong foundation in video editing, visual storytelling, transitions, text animation, and basic color and audio editing.
     Passionate about creating engaging and visually appealing content for advertisements, social media, and digital platforms. 
     Continuously developing my editing skills and learning new techniques to improve the quality of my work. Seeking an entry-level
     Video Editor position where I can apply my creativity, contribute to a team, and grow as a professional editor.</p>
  </div>



  <div className="completed">
  <h2>Skills</h2>
<div className='skills'>
  
    <div>
    {/*<div className='expert-skills'>


    <ul><div className='skill-name'>HTML<br /><p className="level">Expert</p></div></ul>
    <ul><div className='skill-name'>CSS<br /><p className="level">Expert</p></div></ul>
    <ul><div className='skill-name'>JavaScript<br /><p className="level">Expert</p></div></ul>
    <ul><div className='skill-name'>React<br /><p className="level">Expert</p></div></ul></div>
    </div>
   

    <li>
      <div className='intermediate-skills'>
   <ul><div className='skill-name'>Typescript<p className="level">intermediate</p></div></ul>
    <ul><div className='skill-name'>Next Js <p className="level">intermediate</p></div></ul>
    <ul><div className='skill-name'>Figma  <p className="level">intermediate</p></div></ul>
    <ul><div className='skill-name'>Framer <p className="level">intermediate</p></div></ul>
    </div>
    </li>
    </div>*/}
 <div className='expert-skills'>

      
    <ul><div className='skill-name'>Capcut<br /><p className="level">Expert</p></div></ul>
    <ul><div className='skill-name'>visual effects<br /><p className="level">Expert</p></div></ul>
    <ul><div className='skill-name'>Audio editing<br /><p className="level">Expert</p></div></ul>
    <ul><div className='skill-name'>Short Form editing<br /><p className="level">Expert</p></div></ul></div>
    </div>
   

    <li>
      <div className='intermediate-skills'>
   <ul><div className='skill-name'>Blender<p className="level">intermediate</p></div></ul>
    <ul><div className='skill-name'>Shotcut<p className="level">intermediate</p></div></ul>
    
    </div>
    </li>
    </div>

  



  </div>


  </div>
  
   
  </div>
  



 

    </>
  )
}

export default About