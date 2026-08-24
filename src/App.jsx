import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./Skills";
import Education from "./Education";
import Projects from "./Projects";
 import Contact from "./Contact";
function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Contact />
    </>
  );
}

export default App;