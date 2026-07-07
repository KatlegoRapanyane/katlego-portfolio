"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import CinematicLayer from "../CinematicLayer/CinematicLayer";
import { GithubIcon, LinkedinIcon } from "../Icons/Icons";
import { SITE_LINKS } from "../../lib/links";
import styles from "./VideoIntro.module.css";

const VIDEO_SOURCES = [
  { src: "/videos/katlego-hero.mp4", type: "video/mp4" },
  { src: "/videos/katlego-hero.mov", type: "video/quicktime" },
];
const SOUND_HINT_DURATION = 4200;

export default function VideoIntro({ nextSectionId = "work" }) {
  const rootRef = useRef(null);
  const fgVideoRef = useRef(null);
  const bgVideoRef = useRef(null);

  const eyebrowRef = useRef(null);
  const nameLine1Ref = useRef(null);
  const nameLine2Ref = useRef(null);
  const subtitleRef = useRef(null);
  const metaRef = useRef(null);
  const socialRef = useRef(null);
  const videoColRef = useRef(null);
  const controlsRef = useRef(null);
  const scrollIndicatorRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showSoundHint, setShowSoundHint] = useState(true);

  // Entrance animation, orchestrated once on mount.
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      tl.set(rootRef.current, { opacity: 0 })
        .to(rootRef.current, { opacity: 1, duration: 1.1, ease: "power1.out" })
        .from(
          eyebrowRef.current,
          { y: 16, opacity: 0, duration: 0.7 },
          "-=0.6"
        )
        .from(
          nameLine1Ref.current,
          { y: 60, opacity: 0, duration: 1, ease: "power4.out" },
          "-=0.4"
        )
        .from(
          nameLine2Ref.current,
          { y: 60, opacity: 0, duration: 1, ease: "power4.out" },
          "-=0.8"
        )
        .from(subtitleRef.current, { y: 24, opacity: 0, duration: 0.8 }, "-=0.55")
        .from(metaRef.current, { y: 16, opacity: 0, duration: 0.7 }, "-=0.5")
        .from(socialRef.current, { y: 12, opacity: 0, duration: 0.6 }, "-=0.5")
        .from(
          videoColRef.current,
          { scale: 1.04, opacity: 0, duration: 1.3, ease: "power2.out" },
          "-=1.4"
        )
        .from(
          controlsRef.current,
          { y: 12, opacity: 0, duration: 0.6 },
          "-=0.4"
        )
        .from(
          scrollIndicatorRef.current,
          { opacity: 0, duration: 0.8 },
          "-=0.3"
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Auto-hide the "tap for sound" badge after a few seconds.
  useEffect(() => {
    if (!showSoundHint) return;
    const timer = setTimeout(() => setShowSoundHint(false), SOUND_HINT_DURATION);
    return () => clearTimeout(timer);
  }, [showSoundHint]);

  const togglePlay = () => {
    const fg = fgVideoRef.current;
    const bg = bgVideoRef.current;
    if (!fg || !bg) return;

    if (isPlaying) {
      fg.pause();
      bg.pause();
    } else {
      fg.play().catch(() => {});
      bg.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    const fg = fgVideoRef.current;
    if (!fg) return;
    fg.muted = !fg.muted;
    setIsMuted(fg.muted);
    setShowSoundHint(false);
  };

  const scrollToNext = () => {
    const target = document.getElementById(nextSectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className={styles.hero} ref={rootRef}>
      {/* Ambient blurred background layer: a duplicate of the same video */}
      <div className={styles.bgLayer} aria-hidden="true">
        <video
          ref={bgVideoRef}
          className={styles.bgVideo}
          autoPlay
          loop
          muted
          playsInline
        >
          {VIDEO_SOURCES.map((s) => (
            <source key={s.src} src={s.src} type={s.type} />
          ))}
        </video>
      </div>

      <div className={styles.gradientOverlay} aria-hidden="true" />

      <CinematicLayer particleCount={90} />

      <div className={styles.content}>
        <div className={styles.textCol}>
          <span className={styles.eyebrow} ref={eyebrowRef}>
            Full Stack Developer &middot; Johannesburg
          </span>

          <h1 className={styles.name}>
            <span className={styles.nameLine} ref={nameLine1Ref}>
              Katlego
            </span>
            <span className={styles.nameLine} ref={nameLine2Ref}>
              Rapanyane
            </span>
          </h1>

          <p className={styles.subtitle} ref={subtitleRef}>
            IT graduate building the quiet infrastructure and the interfaces
            people actually notice, from AWS-backed systems to
            AI-integrated web applications.
          </p>

          <div className={styles.metaRow} ref={metaRef}>
            <span>B.IT, Business Systems</span>
            <span className={styles.metaDot} aria-hidden="true" />
            <span>AWS Certified</span>
            <span className={styles.metaDot} aria-hidden="true" />
            <span>Available for opportunities</span>
          </div>

          <div className={styles.socialRow} ref={socialRef}>
            <a
              href={SITE_LINKS.github}
              target="_blank"
              rel="noreferrer noopener"
              className={styles.socialLink}
              aria-label="GitHub profile"
            >
              <GithubIcon /> GitHub
            </a>
            <a
              href={SITE_LINKS.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className={styles.socialLink}
              aria-label="LinkedIn profile"
            >
              <LinkedinIcon /> LinkedIn
            </a>
          </div>
        </div>

        <div className={styles.videoCol} ref={videoColRef}>
          <div className={styles.videoFrame}>
            <video
              ref={fgVideoRef}
              className={styles.fgVideo}
              autoPlay
              loop
              muted={isMuted}
              playsInline
            >
              {VIDEO_SOURCES.map((s) => (
                <source key={s.src} src={s.src} type={s.type} />
              ))}
            </video>
            <div className={styles.frameVignette} aria-hidden="true" />
            <div className={styles.frameBorder} aria-hidden="true" />

            <button
              type="button"
              className={`${styles.soundBadge} ${
                showSoundHint ? "" : styles.soundBadgeHidden
              }`}
              onClick={toggleMute}
            >
              <span className={styles.soundBadgePulse} />
              Tap for sound
            </button>
          </div>

          <div className={styles.controls} ref={controlsRef}>
            <button
              type="button"
              className={styles.glassButton}
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause video" : "Play video"}
            >
              {isPlaying ? <PauseIcon /> : <PlayIcon />}
            </button>
            <button
              type="button"
              className={styles.glassButton}
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute video" : "Mute video"}
            >
              {isMuted ? <MutedIcon /> : <UnmutedIcon />}
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        className={styles.scrollIndicator}
        ref={scrollIndicatorRef}
        onClick={scrollToNext}
        aria-label="Scroll to next section"
      >
        <span className={styles.scrollLabel}>Scroll</span>
        <span className={styles.scrollTrack}>
          <span className={styles.scrollPulse} />
        </span>
      </button>
    </section>
  );
}

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M4 2.5v11l9-5.5-9-5.5z" fill="currentColor" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="3.5" y="2.5" width="3" height="11" rx="0.6" fill="currentColor" />
      <rect x="9.5" y="2.5" width="3" height="11" rx="0.6" fill="currentColor" />
    </svg>
  );
}

function MutedIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M2 6h2.6L8 3.2v9.6L4.6 10H2V6z"
        fill="currentColor"
      />
      <path
        d="M10.2 5.4l4 4M14.2 5.4l-4 4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function UnmutedIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 6h2.6L8 3.2v9.6L4.6 10H2V6z" fill="currentColor" />
      <path
        d="M10.6 5.2a4 4 0 010 5.6M12.4 3.6a6.6 6.6 0 010 8.8"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
