import { useState, useEffect } from "react";

import Instagram from "./assets/instagram_5968915.png";
import Github from "./assets/icons8-github-96.png";
import Linkedin from "./assets/linkedin_3992560.png";
import Profile from "./assets/MyFile12_15_2025_5_16_18_PM.png";

import "./home.css";

function Home() {
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setSticky(window.scrollY > 50);
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
     <nav className={`menu ${sticky ? "menu-scroll" : ""}`}>
           <a href="#home" className="home-title">
             Home
           </a>
   
           <a href="#About" className="about-title">
             About
           </a>
   
           <a href="#Qualification" className="qualification-title">
             Qualification
           </a>
   
           <a href="#projects" className="project-title">
             Projects
           </a>
         </nav>
         
         
         <section id="home" className="home-section">
           <div className="g-info">
   
             {/* Social Media */}
             <div className="social-links">
               <a
                 href="https://github.com/henok-hue"
                 target="_blank"
                 rel="noreferrer"
               >
                 <img
                   className="Git-logo"
                   src={Github}
                   alt="GitHub"
                 />
               </a>
   
               <a
                 href="https://www.linkedin.com/in/henok-mohammed-9ab291314/"
                 target="_blank"
                 rel="noreferrer"
               >
                 <img
                   className="Link-logo"
                   src={Linkedin}
                   alt="LinkedIn"
                 />
               </a>
   
               <a href="#">
                 <img
                   className="IG-logo"
                   src={Instagram}
                   alt="Instagram"
                 />
               </a>
             </div>
   
             {/* Introduction */}
             <div className="hero-text">
               <header>Henok</header>
   
               <h1>
                Video Editor
               </h1>
   
               <h4>
                 I'm a passionate Video Editor.
                 I work well in teams as well as individually.
               </h4>
   
               <a
                 href="https://iridescent-meringue-e9e9c9.netlify.app/"
                 target="_blank"
                 rel="noreferrer"
               >
                 <button className="say">
                   Say Hello
                 </button>
               </a>
             </div>
   
             {/* Profile Image */}
               <div className="profile-container">
               <img
                 src={Profile}
                 className="profile-pic"
                 alt="Henok"
               />
             </div>
   
   
           </div>
         </section>
          
         

      
    
    </>
  );
}

export default Home;