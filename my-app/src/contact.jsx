
import React from 'react';



import Email from "./assets/instagram_5968915.png"
import Whatsapp from "./assets/icons8-github-96.png"

import "./contact.css"



function Contact() {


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
   
    <div className="con-section" id="contact">
<p className="con-title">Contact</p>
 <div className="contact">


  <div className="talk">

<ul className="email">
  <li><img src={Email} className="email-img" alt='email logo'/></li>
  <li className="email-title">Email</li>
  <li className="user-name">mohammedhenok9@gmail.com</li>
  <li className='write-me'><a>Write Me</a></li>
  </ul>

  <ul className="whatsapp"><div className='hj'>
    <li><img src={Whatsapp} className="whatsup-img" alt='whatsup logo' /></li>
  <li className="whatsapp-title">Whatsup</li>
   <li className="phone-number">+251975358987</li>
  <li className='write-me'><a>Write Me</a></li></div>
  </ul>
  <form onSubmit={onSubmit}>
   <div className="write">

<ul>  
  <input className="input-name" type="text" name="name" placeholder="Name" />
</ul>
<ul>  
  <input className="input-name" type="text" name="email" placeholder="email" />
</ul>
<ul>  
  <input className="input-name" type="text" name="message" placeholder="message" />
</ul>
  <button className="send-message">Send Message</button>
  </div>
</form>
  
  </div>
 
  </div>
  
  
  
  
  </div>
  
   
  )
}

export default Contact