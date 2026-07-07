"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLinkIcon, VSCodeIcon } from "../Icons/Icons";
import { SITE_LINKS } from "../../lib/links";
import styles from "./Work.module.css";

const PROJECTS = [
  {
    title: "Katlego Code Sound",
    year: "2026",
    kind: "VS Code Extension · Microsoft Marketplace",
    description:
      "Plays custom sounds on code events, save, error, build, because a good build deserves a fanfare. Designed, built, and published solo, start to finish.",
    stack: ["JavaScript", "VS Code Extension API", "vsce CLI"],
    link: {
      href: SITE_LINKS.vsCodeMarketplaceSearch,
      label: "Find it on the Marketplace",
      icon: <VSCodeIcon />,
    },
  },
  {
    title: "Sammy's Beauty Salon",
    year: "2026",
    kind: "Booking Platform",
    description:
      "A client-facing salon booking site with automated confirmation emails, so no appointment ever slips through the cracks.",
    stack: ["HTML", "CSS", "JavaScript", "Google Apps Script"],
  },
  {
    title: "Applications Portal",
    year: "2026",
    kind: "Full Stack Web App",
    description:
      "Form handling, automated email replies, and a Firebase backend, built, deployed, and shipped live on Netlify.",
    stack: ["Firebase", "EmailJS", "Netlify"],
  },
];

export default function Work() {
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
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(`.${styles.card}`, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" className={styles.work} ref={sectionRef}>
      <div className={styles.inner}>
        <span className={styles.eyebrow}>Selected Work</span>
        <h2 className={styles.title}>
          Things I&rsquo;ve built end to end, from idea to shipped.
        </h2>

        <div className={styles.grid}>
          {PROJECTS.map((project) => (
            <article key={project.title} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.cardYear}>{project.year}</span>
                <span className={styles.cardKind}>{project.kind}</span>
              </div>

              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.cardDescription}>{project.description}</p>

              <ul className={styles.stackList}>
                {project.stack.map((tech) => (
                  <li key={tech} className={styles.stackChip}>
                    {tech}
                  </li>
                ))}
              </ul>

              {project.link && (
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={styles.cardLink}
                >
                  {project.link.icon}
                  {project.link.label}
                  <ExternalLinkIcon />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
