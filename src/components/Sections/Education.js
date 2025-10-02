import React from "react";
import Card from "../UI/Card";
import styles from "./Education.module.css";

const Education = () => {
  const education = [
    {
      degree: "Diploma Manajemen Informatika",
      institution: "Politeknik Negeri Jember",
      period: "2022 - 2025",
      location: "Jember, Indonesia",
      gpa: "3.83/4.00",
      description: "Fokus pada pengembangan perangkat lunak, algoritma, dan struktur data. Aktif dalam berbagai proyek pengembangan aplikasi web.",
      achievements: [
        "IPK 3.83",
        "Penerima Beasiswa Prestasi"
      ],
      relevantCourses: [
        "Struktur Data dan Algoritma",
        "Pemrograman Web",
        "Pemrograman Mobile",
        "Basis Data",
        "Rekayasa Perangkat Lunak",
        "Jaringan Komputer"
      ]
    }
  ];

  return (
    <section id="pendidikan" className={styles.education}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Pendidikan</h2>
          <p className={styles.sectionSubtitle}>
            Latar belakang pendidikan dan sertifikasi
          </p>
        </div>

        <div className={styles.educationGrid}>
          {education.map((edu, index) => (
            <Card key={index} variant="spacious" hover className={styles.educationCard}>
              <div className={styles.educationHeader}>
                <div className={styles.degreeInfo}>
                  <h3 className={styles.degree}>{edu.degree}</h3>
                  <h4 className={styles.institution}>{edu.institution}</h4>
                  <div className={styles.educationMeta}>
                    <span className={styles.period}>{edu.period}</span>
                    <span className={styles.location}>{edu.location}</span>
                    <span className={styles.gpa}>GPA: {edu.gpa}</span>
                  </div>
                </div>
              </div>
              
              <p className={styles.description}>{edu.description}</p>
              
              <div className={styles.achievements}>
                <h5 className={styles.achievementsTitle}>Pencapaian:</h5>
                <ul className={styles.achievementsList}>
                  {edu.achievements.map((achievement, achIndex) => (
                    <li key={achIndex} className={styles.achievementItem}>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className={styles.courses}>
                <h5 className={styles.coursesTitle}>Mata Kuliah Terkait:</h5>
                <div className={styles.courseTags}>
                  {edu.relevantCourses.map((course, courseIndex) => (
                    <span key={courseIndex} className={styles.courseTag}>
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
