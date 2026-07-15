import { useState } from "react";

function Contact() {
    const [name, setName] = useState(""); 
    const [email, setEmail] = useState(""); 
    const [message, setMessage] = useState(""); 
       const [isVisible, setIsVisible] = useState(true);
    function handleSubmit(event) {
    event.preventDefault();
    alert("Form Submitted!");
  }

    return(
        <section style={{marginTop:"20px"}}>
                <button
                onClick={() => setIsVisible(!isVisible)}
                style={{ marginBottom: "10px" }}
            >
                {isVisible ? "Ukryj Contact" : "Pokaż Contact"}
            </button>
             {isVisible && (
            <>
            <h2>Contact</h2>
            <form onSubmit={handleSubmit}>
            <input style={{width:"auto"}} type="text" placeholder="Enter your name..." onChange={ (e) => setName(e.target.value)}/>
            <p>Hello {name}</p>
            <input type="email" placeholder="Enter your email..."/> <br /> <br />
            <textarea placeholder="Enter your message..."></textarea> <br />
            <button type="submit" style={{width:"100px",height:"50px", textAlign:"center", borderRadius:"50px"}}>Submit</button>
            </form>
            </>
             )}
        </section>
    );
}
export default Contact;