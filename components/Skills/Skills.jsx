"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Skills.module.css";

const SKILL_GROUPS = [
  {
    label: "Languages & Frameworks",
    accent: "ember",
    skills: [
      "Python",
      "JavaScript",
      "HTML",
      "CSS",
      "React",
      "Electron",
      "Bash scripting",
      "SQL & databases",
    ],
  },
  {
    label: "Cloud & Deployment",
    accent: "blue",
    skills: [
      "AWS Cloud Services",
      "Firebase",
      "Netlify",
      "REST APIs (Claude, Groq)",
    ],
  },
  {
    label: "Tools & Craft",
    accent: "ember",
    skills: [
      "Git & GitHub",
      "VS Code Extension Dev",
      "Google Apps Script",
      "Excel (advanced reporting)",
      "System docs & SOPs",
    ],
  },
  {
    label: "The Human Side",
    accent: "blue",
    skills: [
      "User access management",
      "IT policy & security",
      "Analytical thinking",
      "Attention to detail",
      "Cross-team communication",
      "Issue escalation",
      "Time management",
    ],
  },
];

const LANGUAGES = [
  { name: "English", note: "professional" },
  { name: "isiZulu", note: "fluent" },
  { name: "Sepedi", note: "native" },
  { name: "Setswana", note: "fluent" },
];

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(`.${styles.eyebrow}, .${styles.title}`, {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      gsap.from(`.${styles.group}`, {
        y: 32,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: sectionRef.current, start: "top 65%" },
      });

      gsap.from(`.${styles.langRow}`, {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 40%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" className={styles.skills} ref={sectionRef}>
      <div className={styles.inner}>
        <span className={styles.eyebrow}>Skills &amp; Superpowers</span>
        <h2 className={styles.title}>
          A few things I&rsquo;m fluent in, besides four actual languages.
        </h2>

        <div className={styles.groupGrid}>
          {SKILL_GROUPS.map((group) => (
            <div key={group.label} className={styles.group}>
              <div className={styles.groupHeader}>
                <span
                  className={`${styles.dot} ${
                    group.accent === "blue" ? styles.dotBlue : styles.dotEmber
                  }`}
                />
                <h3 className={styles.groupLabel}>{group.label}</h3>
              </div>
              <ul className={styles.pillList}>
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className={`${styles.pill} ${
                      group.accent === "blue" ? styles.pillBlue : styles.pillEmber
                    }`}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.langRow}>
          <span className={styles.langLabel}>Also fluent in (the actual kind):</span>
          <div className={styles.langPills}>
            {LANGUAGES.map((lang) => (
              <span key={lang.name} className={styles.langPill}>
                {lang.name}
                <span className={styles.langNote}>{lang.note}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
