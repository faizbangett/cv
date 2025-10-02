import React from "react";
import Button from "../UI/Button";
import styles from "./Hero.module.css";

const Hero = () => {
  const handleContactClick = () => {
    const contactSection = document.querySelector("#kontak");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleProjectsClick = () => {
    const projectsSection = document.querySelector("#proyek");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="beranda" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.heroContent}>
          <div className={styles.textContent}>
            <div className={styles.greeting}>
              <span className={styles.wave}></span>
              <span>Halo, saya</span>
            </div>
            
            <h1 className={styles.name}>
              <span className={styles.firstName}>Muhammad </span>
              <span className={styles.lastName}>Alfin Faiz</span>
            </h1>
            
            <h2 className={styles.title}>
              Full Stack Developer
            </h2>
            
            <p className={styles.description}>
              Saya seorang pengembang web yang passionate dalam menciptakan 
              aplikasi web yang modern, responsif, dan user-friendly. 
              Berpengalaman dalam React, Node.js, dan berbagai teknologi web lainnya.
            </p>
            
            <div className={styles.buttons}>
              <Button 
                variant="primary" 
                size="large"
                onClick={handleContactClick}
              >
                Hubungi Saya
              </Button>
              <Button 
                variant="secondary" 
                size="large"
                onClick={handleProjectsClick}
              >
                Lihat Proyek
              </Button>
            </div>
          </div>
          
          <div className={styles.imageContent}>
            <div className={styles.profileImage}>
              <div className={styles.imagePlaceholder}>
                <span className={styles.placeholderText}>Foto Profil</span>
              </div>
            </div>
            <div className={styles.floatingElements}>
              <div className={styles.floatingElement}>React</div>
              <div className={styles.floatingElement}>JavaScript</div>
              <div className={styles.floatingElement}>CSS3</div>
              <div className={styles.floatingElement}>Node.js</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
