import React from "react";
import Card from "../UI/Card";
import styles from "./Experience.module.css";

const Experience = () => {
  const experiences = [
    {
      company: "Tech Solutions Inc.",
      position: "Senior Full Stack Developer",
      period: "2022 - Sekarang",
      location: "Jakarta, Indonesia",
      description: "Mengembangkan aplikasi web skala enterprise menggunakan React, Node.js, dan cloud services. Memimpin tim pengembangan dan bertanggung jawab atas arsitektur sistem.",
      achievements: [
        "Meningkatkan performa aplikasi hingga 40%",
        "Mengimplementasikan CI/CD pipeline",
        "Mentoring junior developers"
      ],
      technologies: ["React", "Node.js", "AWS", "Docker", "PostgreSQL"]
    },
    {
      company: "Digital Agency Pro",
      position: "Frontend Developer",
      period: "2021 - 2022",
      location: "Bandung, Indonesia",
      description: "Mengembangkan antarmuka pengguna untuk berbagai klien menggunakan React, Vue.js, dan modern CSS frameworks. Berkolaborasi dengan tim desain untuk menciptakan pengalaman pengguna yang optimal.",
      achievements: [
        "Menyelesaikan 15+ proyek klien",
        "Mengoptimalkan loading time hingga 50%",
        "Mengimplementasikan responsive design"
      ],
      technologies: ["React", "Vue.js", "Tailwind CSS", "Figma", "Git"]
    },
    {
      company: "StartupXYZ",
      position: "Junior Web Developer",
      period: "2020 - 2021",
      location: "Yogyakarta, Indonesia",
      description: "Bergabung sebagai developer junior dan belajar pengembangan web full-stack. Berkontribusi dalam pengembangan fitur-fitur aplikasi dan maintenance sistem.",
      achievements: [
        "Belajar teknologi web modern",
        "Berkontribusi dalam 5+ fitur utama",
        "Mendapatkan promosi dalam 1 tahun"
      ],
      technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"]
    }
  ];

  return (
    <section id="pengalaman" className={styles.experience}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Pengalaman Kerja</h2>
          <p className={styles.sectionSubtitle}>
            Perjalanan karir dan pengalaman profesional saya
          </p>
        </div>

        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <div key={index} className={styles.timelineItem}>
              <div className={styles.timelineMarker}>
                <div className={styles.markerDot}></div>
                {index < experiences.length - 1 && (
                  <div className={styles.timelineLine}></div>
                )}
              </div>
              
              <Card variant="spacious" hover className={styles.experienceCard}>
                <div className={styles.experienceHeader}>
                  <div className={styles.experienceInfo}>
                    <h3 className={styles.position}>{exp.position}</h3>
                    <h4 className={styles.company}>{exp.company}</h4>
                    <div className={styles.experienceMeta}>
                      <span className={styles.period}>{exp.period}</span>
                      <span className={styles.location}>{exp.location}</span>
                    </div>
                  </div>
                </div>
                
                <p className={styles.description}>{exp.description}</p>
                
                <div className={styles.achievements}>
                  <h5 className={styles.achievementsTitle}>Pencapaian Utama:</h5>
                  <ul className={styles.achievementsList}>
                    {exp.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className={styles.achievementItem}>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className={styles.technologies}>
                  <h5 className={styles.technologiesTitle}>Teknologi:</h5>
                  <div className={styles.techTags}>
                    {exp.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className={styles.techTag}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
