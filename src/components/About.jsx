

function About(props) {
    return(
        <section style={{backgroundColor:"#202020"}}>
            <h2>About me</h2>
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>City: {props.city}</p>
            <p>University: {props.university}</p>
        </section>
    );
}
export default About;