import React, { useState } from "react";
import Card from "../UI/Card";
import Button from "../UI/Button";
import styles from "./Contact.module.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
      
      // Reset status after 3 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 3000);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: "",
      title: "Email",
      value: "alfinfaiz000@gmail.com",
      link: "mailto:alfinfaiz000@gmail.com"
    },
    {
      icon: "",
      title: "Phone",
      value: "+62 8953-6708-3622",
      link: "tel:+62895367083622"
    },
    {
      icon: "",
      title: "Location",
      value: "Jember, Indonesia",
      link: "https://maps.app.goo.gl/8fJCEVhiFuy1pqeC9"
    },
    {
      icon: "",
      title: "LinkedIn",
      value: "linkedin.com/in/johndoe",
      link: "https://linkedin.com/in/johndoe"
    }
  ];

  const socialLinks = [
    { name: "GitHub", icon: "", url: "https://github.com" },
    { name: "LinkedIn", icon: "", url: "https://linkedin.com" },
    { name: "Twitter", icon: "", url: "https://twitter.com" },
    { name: "Instagram", icon: "", url: "https://instagram.com" }
  ];

  return (
    <section id="kontak" className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Hubungi Saya</h2>
          <p className={styles.sectionSubtitle}>
            Mari berkolaborasi dan wujudkan ide Anda bersama
          </p>
        </div>

        <div className={styles.contactContent}>
          <div className={styles.contactInfo}>
            <Card variant="spacious" className={styles.infoCard}>
              <h3 className={styles.infoTitle}>Informasi Kontak</h3>
              <p className={styles.infoDescription}>
                Saya selalu terbuka untuk diskusi tentang proyek baru, 
                ide kreatif, atau kesempatan untuk menjadi bagian dari visi Anda.
              </p>
              
              <div className={styles.contactDetails}>
                {contactInfo.map((info, index) => (
                  <div key={index} className={styles.contactItem}>
                    <div className={styles.contactIcon}>{info.icon}</div>
                    <div className={styles.contactText}>
                      <h4 className={styles.contactTitle}>{info.title}</h4>
                      <a 
                        href={info.link} 
                        className={styles.contactValue}
                        target={info.link.startsWith("http") ? "_blank" : "_self"}
                        rel={info.link.startsWith("http") ? "noopener noreferrer" : ""}
                      >
                        {info.value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.socialSection}>
                <h4 className={styles.socialTitle}>Ikuti Saya</h4>
                <div className={styles.socialLinks}>
                  {socialLinks.map((social, index) => (
                    <a 
                      key={index}
                      href={social.url} 
                      className={styles.socialLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                    >
                      <span className={styles.socialIcon}>{social.icon}</span>
                      <span className={styles.socialName}>{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <div className={styles.contactForm}>
            <Card variant="spacious" className={styles.formCard}>
              <h3 className={styles.formTitle}>Kirim Pesan</h3>
              
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.formLabel}>
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={styles.formInput}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.formLabel}>
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={styles.formInput}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="subject" className={styles.formLabel}>
                    Subjek
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className={styles.formInput}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message" className={styles.formLabel}>
                    Pesan
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={styles.formTextarea}
                    rows="5"
                    required
                  ></textarea>
                </div>

                <Button 
                  type="submit" 
                  variant="primary" 
                  size="large"
                  className={styles.submitButton}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Mengirim..." : "Kirim Pesan"}
                </Button>

                {submitStatus === "success" && (
                  <div className={styles.successMessage}>
                     Pesan berhasil dikirim! Saya akan segera membalas.
                  </div>
                )}
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
