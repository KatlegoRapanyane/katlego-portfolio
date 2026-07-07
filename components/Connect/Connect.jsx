"use client";

import { GithubIcon, LinkedinIcon, MailIcon } from "../Icons/Icons";
import { SITE_LINKS } from "../../lib/links";
import styles from "./Connect.module.css";

export default function Connect() {
  return (
    <section className={styles.connect}>
      <div className={styles.inner}>
        <span className={styles.eyebrow}>Let&rsquo;s Talk</span>
        <h2 className={styles.title}>
          Got infrastructure to build, or a bug that needs a sound effect?
        </h2>
        <p className={styles.subtitle}>
          Open to full-time roles, freelance builds, and interesting problems
          in server infrastructure and full stack development.
        </p>

        <div className={styles.buttonRow}>
          <a
            href={SITE_LINKS.email}
            className={`${styles.button} ${styles.buttonPrimary}`}
          >
            <MailIcon /> Say hello
          </a>
          <a
            href={SITE_LINKS.github}
            target="_blank"
            rel="noreferrer noopener"
            className={styles.button}
          >
            <GithubIcon /> GitHub
          </a>
          <a
            href={SITE_LINKS.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className={styles.button}
          >
            <LinkedinIcon /> LinkedIn
          </a>
        </div>

        <p className={styles.footNote}>
          Johannesburg, South Africa · katlego.rapanyane@icloud.com · 060 309 6554
        </p>
      </div>
    </section>
  );
}
