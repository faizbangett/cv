import React from "react";
import Navbar from "./components/Layout/Navbar";
import Footer from "./components/Layout/Footer";
import Hero from "./components/Sections/Hero";
import About from "./components/Sections/About";
import Skills from "./components/Sections/Skills";
import Experience from "./components/Sections/Experience";
import Education from "./components/Sections/Education";
import Projects from "./components/Sections/Projects";
import Contact from "./components/Sections/Contact";
import styles from "./App.module.css";
import "./index.css";

function App() {
  return (
    <div className={styles.app}>
      <Navbar />
      <main className={styles.main}>
        <section className={styles.section}>
          <Hero />
        </section>
        <section className={styles.section}>
          <About />
        </section>
        <section className={styles.section}>
          <Skills />
        </section>
        <section className={styles.section}>
          <Experience />
        </section>
        <section className={styles.section}>
          <Education />
        </section>
        <section className={styles.section}>
          <Projects />
        </section>
        <section className={styles.section}>
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
