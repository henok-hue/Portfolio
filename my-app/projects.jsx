import { useState , useEffect } from 'react';

import "./projects.css"
import lux from "./src/assets/lux.jpeg";
import luxmini from "./src/assets/luxmini.jpeg";
import qumini from "./src/assets/qua mini.jpeg";
import ary from "./src/assets/aryvax.jpeg";
import arymini from "./src/assets/aryvax min.jpeg";
import edu from "./src/assets/edu.jpeg";
import edumimi from "./src/assets/edumini.jpeg";
import lap from  "./src/assets/OBDKVI0.jpg"
import quiz from "./src/assets/Screenshot_29-11-2025_101132_elaborate-kashata-cf7188.netlify.app.jpeg"
import taste from "./src/assets/Screenshot_5-12-2025_235731_astounding-gecko-7cb06a.netlify.app.jpeg"
import hmini from "./src/assets/Screenshot_5-12-2025_234533_mellow-tartufo-5ec270.netlify.app.jpeg"
import house from "./src/assets/Screenshot_5-12-2025_234533_mellow-tartufo-5ec270.netlify.app.jpeg"
import todo from "./src/assets/Screenshot_5-12-2025_234533_mellow-tartufo-5ec270.netlify.app.jpeg"
import tdmini from "./src/assets/Screenshot_28-8-2025_52928_dedicated-hand-264799.framer.app.jpeg"
import tmini from "./src/assets/Screenshot_5-12-2025_235731_astounding-gecko-7cb06a.netlify.app.jpeg"
import Guidance from "./src/assets/Main-removebg-preview.png"
import Quiz from "./src/assets/quiz.jpeg"
import Quizmimi from "./src/assets/quiz mimi.jpeg"
import qua from "./src/assets/qua.jpeg"
import drink from "./src/assets/drink.jpeg"
import coffe from "./src/assets/coff.jpeg"
import head from "./src/assets/head.jpeg"
import vpn from "./src/assets/vpn.jpeg"
import { use, useRef } from 'react';
function Projects() {
const [sticky , setSticky] = useState(false);
      useEffect(() => {
       window.addEventListener('scroll', ()=>{window.scrollY > 50 ? setSticky(true) : setSticky(false);
    
       })
    
      },[])
      const Slider = useRef();
  let tx = 0;
  const slideForward = ()=> {
if(tx > -100){
  tx -= 1605;

}
Slider.current.style.transform = `translateX(${tx}%)`;

  }
  const slideBackward = ()=> {
    if(tx < 0){
      tx += 1605;
    
    }
    Slider.current.style.transform = `translateX(${tx}%)`;
     
  }

  return (
    <>
   {/* <body>
   <section className="proj-sec">
<div  id="projects"></div>
<p className="pro">Projects</p>
<div className="proj-btns">
<button className="front-end" onClick={slideBackward}>Front-End</button>
<button className="ui-ux" onClick={slideForward}>UI/UX</button></div>
 <div className='slides'>











 <div className='front'>
<div className="type-proj" >
<div ref={Slider} className="ji">
 <div className="proj-boxes" >

<div className='jr'>
   
  <div className="to-do">
    <a href='https://courageous-sherbet-85ed97.netlify.app/'>
<div className="td-pics">
  <img src= {quiz} className="note"/>
   <img src= {quiz} className="note-min"/>
   </div></a>
  </div>

  <div className="house">
   <a href='https://mellow-tartufo-5ec270.netlify.app/'>
 <div className="house-pics">
  <img src= {hmini} className="noe"/>
   <img src= {house} className="noe-min"/>
   </div></a>
 
</div>


</div>

<div className='jus'>
  
  <div className="tasty"> <a href='https://coruscating-frangollo-4a6b20.netlify.app/'>
  <div className="taste-pics">
  <img src= {taste} className="notes"/>
   <img src= {tmini} className="notes-min"/>
   </div></a>
  </div>

  <div className="quiz"><a href='https://stupendous-bonbon-3e78a4.netlify.app/'>
 <div className="q-pic">
  <img src= {Quiz} className="noes"/>
   <img src= {Quizmimi} className="noes-min"/>
  </div></a>
</div>



</div>






<div className='ui'>

 <div className="boxe" >

<div className='jr'>
 
  <div className="qua">
    <a href='https://digital-functions-695602.framer.app/'>
   
   <div className="td-pics">
  <img src= {qua} className="note"/>
   <img src= {qumini} className="note-min"/></div></a>
  </div> 

  <div className="ary">
    <a href='https://faithful-pentagon-113454.framer.app/' >
<div className="house-pics">
  <img src= {ary} className="noe"/>
   <img src= {arymini} className="noe-min"/>
   </div></a>
  </div>



</div></div>

<div className='jus'>
   
 





 <div className="lux"> <a href='https://dedicated-hand-264799.framer.app/'>
 <div className="taste-pics">
  <img src= {lux} className="notes"/>
   <img src= {luxmini} className="notes-min"/>
  </div></a>
  </div>

<div className="edu">
    <a href='https://dedicated-hand-264799.framer.app/'>
  <div className="q-pic">
  <img src= {edu} className="noes"/>
   <img src= {edumimi} className="noes-min"/>
 </div></a></div>
 </div></div>

</div></div></div></div></div>




 

</section></body>*/}

 <body>
   <section className="proj-sec">
<div  id="projects"></div>
<p className="pro">Projects</p>













 <div className='front'>
<div className="type-proj" >
<div ref={Slider} className="ji">
 <div className="proj-boxes" >

<div className='jr'>
   
  <div className="to-do">
    <a href='https://drive.google.com/file/d/1ATUkMin7xEPsi37-R6ChSuw_FDi8868H/view?usp=sharing'>
<div className="td-pics">
  <img src= {drink} className="note"/>
   
   </div></a>
  </div>

  <div className="house">
   <a href='https://drive.google.com/file/d/1rIhJrqckyG_z6Ao6vGryfp-tuzaUKIAu/view?usp=sharing '>
 <div className="house-pics">

   <img src= {coffe} className="noe"/>
   </div></a>
 
</div>


</div>

<div className='jus'>
  
  <div className="tasty"> <a href=' https://drive.google.com/file/d/1QecOD-6t5mM4crmZjNbmox91gulrEwES/view?usp=sharing'>
  <div className="taste-pics">
  <img src= {head} className="notes"/>
 
   </div></a>
  </div>

  <div className="quiz"><a href='https://drive.google.com/file/d/1VIyTxjILv2T2GjsI5dS5Kck_IG2LrzpQ/view?usp=sharing'>
 <div className="q-pic">
  <img src= {vpn} className="noes"/>
  
  </div></a>
</div>



</div>






</div></div></div></div>




 

</section></body>




    </>
  )
}

export default Projects