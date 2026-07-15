
function Hero() {
    return(
        <section style={{backgroundColor:"#292929", display:"flex", justifyContent:"space-evenly", alignItems:"center"}}>
            <div>
            <img src="profilowe.png" alt="Profile Picture" style={{width:"150px",height:"150px" ,borderRadius:"500px", margin:"50px"}} />
            
            </div>
            <div>
                <h2>Konrad B</h2>
            <p>Web Developer</p>
            <p>I love building beautiful websites.</p>
            </div>
        </section>
    );
}
export default Hero;