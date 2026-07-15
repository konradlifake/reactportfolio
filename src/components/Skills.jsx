
function Skills() {
    const skills = ["HTML", "CSS", "JavaScript", "React", "NodeJS"]; 
    return(
        <section>
            <h2>Skills</h2>
            <div style={{display:"flex", justifyContent:"space-evenly", color:"white"}}>
            {skills.map((skill) => (
                <div className="skil" style={{border:"1px dotted white", borderRadius:"50px", width:"130px", height:"130px", display:"flex", alignItems:"center", justifyContent:"center"}}>{skill}</div>
            ))}
            </div>
        </section>
    );
}
export default Skills;