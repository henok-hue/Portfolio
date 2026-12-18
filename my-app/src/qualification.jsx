import { useState , useEffect } from 'react';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import React from 'react';



import "./qualification.css"
import Guidance from "./assets/Main-removebg-preview.png"
import logo from "./assets/new_logo.png"


function Qualification() {
const [sticky , setSticky] = useState(false);
      useEffect(() => {
       window.addEventListener('scroll', ()=>{window.scrollY > 50 ? setSticky(true) : setSticky(false);
    
       })
    
      },[])
 const [result, setResult] = React.useState("");
  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "447ed1dd-fbcc-4384-a5b3-6324711c53a1");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <>
   
<p className="my-qualities" >Qualification</p>


 
    
<section className="qualification" id= "Qualification">
 
  <div className="box">
    <div><p className="exp-title">Exprience</p>
  <div className="embrass"><img src={Guidance} className="ge-img" alt='Guidance-logo' /><div className='company-name'>Guaidance Embrass <br /> (Mar - jun 2025)</div> </div>
  
   <h5>Role: Front End Developer</h5>
    <h5>Job Type: Volunteer</h5>
     <h5>Duration: Guaidance Embrass</h5>
     <h5>Letter Of Recomandation: <a href='https://drive.google.com/file/d/1xaN9JzSnPEIhzFDp-mZrfEmWyzzNgX1y/view?usp=sharing'>LINK</a></h5>
 <a href= "https://drive.google.com/file/d/1luwMNeasiY0EeyKBLp7BI7Vpn2ObV-No/view?usp=sharing" className="cv"> Open CV</a> 
 
 </div>
</div>
  <div className="box"> <p className="cert-title">Certification </p>
 
  <p className="intro">Introduction To Front-End Development</p>
  <img src={logo} className='bn' alt='skillup-logo' />

  <div className='link'>Link: <a className='dc' href='https://drive.google.com/file/d/17-zLZMlt_WoyL_U4bt25_RTO-MrT13qb/view?usp=sharing'>link</a>  </div>
   <h6>Study Duration: May - July 2025</h6>
    <h6>Company: Skill Up</h6>
  </div>
  
   
  
  
  
  </section>


  
    </>
  )
}

export default Qualification