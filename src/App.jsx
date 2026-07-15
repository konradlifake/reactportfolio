import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";


function App() {
  return (
    <>
      <NavBar></NavBar>
      <Hero></Hero>
      <About name="Konrad" age="17" city="Zwierzyniec" university="Technikum im. Jana Zamoyskiego w Zwierzyńcu"></About>
      <Skills></Skills>
      <Projects></Projects>
      <Contact></Contact>
      <Footer></Footer>
    </>
  );
}

export default App;