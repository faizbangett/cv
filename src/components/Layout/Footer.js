import React from "react";
import styles from "./Footer.module.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: "#beranda", label: "Beranda" },
    { href: "#tentang", label: "Tentang" },
    { href: "#keahlian", label: "Keahlian" },
    { href: "#pengalaman", label: "Pengalaman" },
    { href: "#pendidikan", label: "Pendidikan" },
    { href: "#proyek", label: "Proyek" },
    { href: "#kontak", label: "Kontak" }
  ];

  const socialLinks = [
    { href: "https://github.com", label: "GitHub", icon: "" },
    { href: "https://linkedin.com", label: "LinkedIn", icon: "" },
    { href: "mailto:email@example.com", label: "Email", icon: "" }
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerContent}>
          {/* Brand Section */}
          <div className={styles.brandSection}>
            <h3 className={styles.brandName}>Portfolio</h3>
            <p className={styles.brandDescription}>
              Seorang pengembang web yang passionate dalam menciptakan solusi digital yang inovatif dan user-friendly.
            </p>
          </div>

          {/* Quick Links */}
          <div className={styles.linksSection}>
            <h4 className={styles.sectionTitle}>Navigasi Cepat</h4>
            <ul className={styles.linksList}>
              {quickLinks.map((link) => (
                <li key={link.href} className={styles.linkItem}>
                  <a 
                    href={link.href} 
                    className={styles.link}
                    onClick={(e) => handleNavClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className={styles.socialSection}>
            <h4 className={styles.sectionTitle}>Hubungi Saya</h4>
            <div className={styles.socialLinks}>
              {socialLinks.map((social) => (
                <a 
                  key={social.href}
                  href={social.href} 
                  className={styles.socialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <span className={styles.socialIcon}>{social.icon}</span>
                  <span className={styles.socialLabel}>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className={styles.copyright}>
          <p>&copy; {currentYear} Portfolio. Semua hak dilindungi.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
