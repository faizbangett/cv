import React from "react";
import Card from "../UI/Card";
import styles from "./About.module.css";

const About = () => {
  const stats = [
    { number: "3+", label: "Tahun Pengalaman" },
    { number: "50+", label: "Proyek Selesai" },
    { number: "20+", label: "Klien Puas" },
    { number: "100%", label: "Komitmen" }
  ];

  const interests = [
    { icon: "", title: "Web Development", description: "Membangun aplikasi web modern dengan teknologi terbaru" },
    { icon: "", title: "Mobile Apps", description: "Pengembangan aplikasi mobile cross-platform" },
    { icon: "", title: "UI/UX Design", description: "Mendesain antarmuka yang intuitif dan menarik" },
    { icon: "", title: "DevOps", description: "Otomatisasi deployment dan manajemen infrastruktur" }
  ];

  return (
    <section id="tentang" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Tentang Saya</h2>
          <p className={styles.sectionSubtitle}>
            Mari berkenalan lebih dekat dengan saya
          </p>
        </div>

        <div className={styles.aboutContent}>
          <div className={styles.textContent}>
            <div className={styles.intro}>
              <h3 className={styles.introTitle}>Saya Muhammad Alfin Faiz</h3>
              <p className={styles.introText}>
                Saya adalah seorang Full Stack Developer dengan pengalaman lebih dari 3 tahun 
                dalam pengembangan aplikasi web. Saya memiliki passion yang besar dalam 
                teknologi dan selalu ingin belajar hal-hal baru.
              </p>
              <p className={styles.introText}>
                Saya percaya bahwa teknologi yang baik adalah teknologi yang dapat 
                memecahkan masalah nyata dan memberikan nilai tambah bagi pengguna. 
                Oleh karena itu, saya selalu fokus pada kualitas kode, performa, 
                dan pengalaman pengguna.
              </p>
            </div>

            <div className={styles.stats}>
              {stats.map((stat, index) => (
                <div key={index} className={styles.statItem}>
                  <div className={styles.statNumber}>{stat.number}</div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.interestsContent}>
            <h3 className={styles.interestsTitle}>Minat & Keahlian</h3>
            <div className={styles.interestsGrid}>
              {interests.map((interest, index) => (
                <Card key={index} variant="compact" hover className={styles.interestCard}>
                  <div className={styles.interestIcon}>{interest.icon}</div>
                  <h4 className={styles.interestTitle}>{interest.title}</h4>
                  <p className={styles.interestDescription}>{interest.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
