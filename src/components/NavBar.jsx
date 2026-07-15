
function NavBar() {
    return(
        <nav style={{display:"flex", justifyContent:"space-between", backgroundColor:"white", height:"70px"}}>
        
             <div style={{display:"flex", alignItems:"center"}}>
               <img src="logo.png" alt="Logo" style={{width:"70px"}}/>
               <h2 style={{color:"black",marginLeft:"5px"}}>My Portfolio</h2>
             </div>
             <div style={{display:"flex", alignItems:"center"}}>
               <p style={{margin:"5px", color:"black" }}>Home</p>
               <p style={{margin:"5px", color:"black" }}>About</p>
               <p style={{margin:"5px", color:"black" }}>Skills</p>
               <p style={{margin:"5px", color:"black" }}>Projects</p>
               <p style={{margin:"5px", color:"black" }}>Contact</p>
             </div>
        </nav>
    ); 
}
export default NavBar;