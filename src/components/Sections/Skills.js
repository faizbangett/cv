import React from "react";
import Card from "../UI/Card";
import styles from "./Skills.module.css";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "React", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "TypeScript", level: 80 },
        { name: "HTML/CSS", level: 95 },
        { name: "Tailwind CSS", level: 85 },
        { name: "Next.js", level: 75 }
      ]
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 80 },
        { name: "Python", level: 75 },
        { name: "MongoDB", level: 80 },
        { name: "PostgreSQL", level: 70 },
        { name: "REST API", level: 85 }
      ]
    },
    {
      title: "Tools & Technologies",
      skills: [
        { name: "Git", level: 90 },
        { name: "Docker", level: 70 },
        { name: "AWS", level: 65 },
        { name: "Figma", level: 75 },
        { name: "VS Code", level: 95 },
        { name: "Linux", level: 80 }
      ]
    }
  ];

  const softSkills = [
    "Problem Solving",
    "Team Collaboration",
    "Communication",
    "Time Management",
    "Adaptability",
    "Continuous Learning"
  ];

  return (
    <section id="keahlian" className={styles.skills}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Keahlian & Keterampilan</h2>
          <p className={styles.sectionSubtitle}>
            Teknologi dan tools yang saya kuasai
          </p>
        </div>

        <div className={styles.skillsContent}>
          <div className={styles.technicalSkills}>
            {skillCategories.map((category, categoryIndex) => (
              <Card key={categoryIndex} variant="spacious" className={styles.skillCategory}>
                <h3 className={styles.categoryTitle}>{category.title}</h3>
                <div className={styles.skillsList}>
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className={styles.skillItem}>
                      <div className={styles.skillHeader}>
                        <span className={styles.skillName}>{skill.name}</span>
                        <span className={styles.skillLevel}>{skill.level}%</span>
                      </div>
                      <div className={styles.progressBar}>
                        <div 
                          className={styles.progressFill}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          <div className={styles.softSkills}>
            <Card variant="spacious" className={styles.softSkillsCard}>
              <h3 className={styles.categoryTitle}>Soft Skills</h3>
              <div className={styles.softSkillsGrid}>
                {softSkills.map((skill, index) => (
                  <div key={index} className={styles.softSkillTag}>
                    {skill}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
