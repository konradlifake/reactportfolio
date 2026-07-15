import { useState } from "react";

function Projects() {
    const [count, setCount] = useState(0);
const projects = [ { title:"E-Commerce", description: "Online Shopping Website", image:"https://picsum.photos/200/300?random=15" },
                    { title: "Portfolio", description: "Personal Website", image: "https://picsum.photos/200/300?random=16" },
                     { title: "Calculator", description: "React Calculator", image:"https://picsum.photos/200/300?random=17" } ]; 
    return(
        <section style={{marginTop:"50px", backgroundColor:"#2b2b2b"}}>
            <h2>Projects</h2>
            <div style={{display:"flex", justifyContent:"space-between"}}>
            {projects.map((project,index) => (
                <div key={project.index} style={{border:"1px solid white", padding:"30px", borderRadius:"50px"}}>
                    <h2>{project.title}</h2>
                    <p>{project.description}</p> <br />
                    <img src={project.image} alt={project.title} /> <br />
                    

                </div>
            ))}
            
            </div>
            <h3>Likes: {count}</h3>
                    <button
        onClick={() => setCount(count + 1)}
      >
        Increase
      </button>
        </section>
    );
}
export default Projects;