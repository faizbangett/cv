import React from "react";
import Card from "../UI/Card";
import Button from "../UI/Button";
import styles from "./Projects.module.css";

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Platform e-commerce lengkap dengan sistem pembayaran, manajemen produk, dan dashboard admin. Dibangun menggunakan React, Node.js, dan MongoDB.",
      image: "",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "AWS"],
      features: [
        "Sistem pembayaran terintegrasi",
        "Dashboard admin yang komprehensif",
        "Responsive design",
        "Real-time notifications"
      ],
      github: "https://github.com",
      demo: "https://demo.com",
      status: "Completed"
    },
    {
      title: "Task Management App",
      description: "Aplikasi manajemen tugas kolaboratif dengan fitur real-time updates, drag-and-drop, dan sistem notifikasi. Menggunakan React, Socket.io, dan PostgreSQL.",
      image: "",
      technologies: ["React", "Socket.io", "PostgreSQL", "Express", "Redis"],
      features: [
        "Real-time collaboration",
        "Drag and drop interface",
        "Team management",
        "Progress tracking"
      ],
      github: "https://github.com",
      demo: "https://demo.com",
      status: "Completed"
    },
    {
      title: "Weather Dashboard",
      description: "Dashboard cuaca interaktif dengan prediksi 7 hari, peta cuaca, dan notifikasi cuaca ekstrem. Mengintegrasikan API cuaca dan geolocation.",
      image: "",
      technologies: ["React", "Chart.js", "OpenWeather API", "Leaflet", "PWA"],
      features: [
        "Prediksi cuaca 7 hari",
        "Peta cuaca interaktif",
        "Geolocation support",
        "PWA capabilities"
      ],
      github: "https://github.com",
      demo: "https://demo.com",
      status: "Completed"
    },
    {
      title: "Social Media Analytics",
      description: "Platform analitik media sosial dengan visualisasi data, laporan otomatis, dan dashboard real-time. Dibangun untuk membantu bisnis menganalisis performa media sosial.",
      image: "",
      technologies: ["React", "D3.js", "Python", "FastAPI", "PostgreSQL"],
      features: [
        "Visualisasi data interaktif",
        "Laporan otomatis",
        "Multi-platform support",
        "Real-time analytics"
      ],
      github: "https://github.com",
      demo: "https://demo.com",
      status: "In Progress"
    },
    {
      title: "Learning Management System",
      description: "Sistem manajemen pembelajaran online dengan fitur video streaming, quiz interaktif, dan tracking progress siswa. Mendukung berbagai format konten pembelajaran.",
      image: "",
      technologies: ["React", "Node.js", "MongoDB", "WebRTC", "AWS S3"],
      features: [
        "Video streaming",
        "Interactive quizzes",
        "Progress tracking",
        "Multi-format content"
      ],
      github: "https://github.com",
      demo: "https://demo.com",
      status: "Completed"
    },
    {
      title: "Restaurant Management System",
      description: "Sistem manajemen restoran dengan fitur pemesanan online, manajemen menu, dan laporan penjualan. Terintegrasi dengan sistem pembayaran dan delivery.",
      image: "",
      technologies: ["React", "Node.js", "MySQL", "Socket.io", "Razorpay"],
      features: [
        "Online ordering system",
        "Menu management",
        "Sales reporting",
        "Delivery tracking"
      ],
      github: "https://github.com",
      demo: "https://demo.com",
      status: "Completed"
    }
  ];

  return (
    <section id="proyek" className={styles.projects}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Portfolio Proyek</h2>
          <p className={styles.sectionSubtitle}>
            Kumpulan proyek yang telah saya kerjakan
          </p>
        </div>

        <div className={styles.projectsGrid}>
          {projects.map((project, index) => (
            <Card key={index} variant="default" hover className={styles.projectCard}>
              <div className={styles.projectImage}>
                <div className={styles.imagePlaceholder}>
                  <span className={styles.imageIcon}>{project.image}</span>
                </div>
                <div className={styles.projectStatus}>
                  <span className={`${styles.statusBadge} ${styles[project.status.toLowerCase().replace(" ", "")]}`}>
                    {project.status}
                  </span>
                </div>
              </div>
              
              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>
                
                <div className={styles.projectFeatures}>
                  <h4 className={styles.featuresTitle}>Fitur Utama:</h4>
                  <ul className={styles.featuresList}>
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className={styles.featureItem}>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className={styles.projectTechnologies}>
                  <h4 className={styles.technologiesTitle}>Teknologi:</h4>
                  <div className={styles.techTags}>
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className={styles.techTag}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className={styles.projectActions}>
                  <Button 
                    variant="outline" 
                    size="small"
                    onClick={() => window.open(project.github, "_blank")}
                  >
                    GitHub
                  </Button>
                  <Button 
                    variant="primary" 
                    size="small"
                    onClick={() => window.open(project.demo, "_blank")}
                  >
                    Demo
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
