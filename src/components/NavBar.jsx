
function NavBar() {
    return(
        <nav style={{display:"flex", justifyContent:"space-between", backgroundColor:"white", height:"70px"}}>
        
             <div style={{display:"flex", alignItems:"center"}}>
               <img src="logo.png" alt="Logo" style={{width:"70px"}}/>
               <h2 style={{color:"black",marginLeft:"5px"}}>My Portfolio</h2>
             </div>
             <div style={{display:"flex", alignItems:"center"}}>
               <a style={{margin:"5px", color:"black"}} href="#">Home</a>
               <a style={{margin:"5px", color:"black"}} href="#">About</a>
               <a style={{margin:"5px", color:"black"}} href="#">Skills</a>
               <a style={{margin:"5px", color:"black"}} href="#">Projects</a>
               <a style={{margin:"5px", color:"black"}} href="#">Contact</a>
             </div>
        </nav>
    ); 
}
export default NavBar;