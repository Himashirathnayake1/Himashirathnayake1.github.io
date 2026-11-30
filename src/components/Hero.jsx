import React, { useEffect, useRef } from 'react';
import { TypeAnimation } from 'react-type-animation';
import { useTheme } from '../context/ThemeContext';
import heroImage from '../assets/about.png';
import skills from '../data/skills';

const roles = [
  'Web Developer',
  1200,
  'Mobile Developer',
  1200,
  'Flutter Developer',
  1200,
  'AI Solutions Developer',
  1200,
];

const featuredSkills = ['Flutter', 'Node.js', 'React'];
const heroSkills = [
  ...featuredSkills.flatMap((name) => skills.filter((skill) => skill.name === name)),
  ...skills.filter((skill) => !featuredSkills.includes(skill.name)),
];
const skillAccents = {
  Flutter: '#38bdf8',
  'Node.js': '#34d399',
  React: '#61dafb',
};

const Hero = () => {
  const { isDark } = useTheme();
  const trackRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    let frame = 0;

    const updateScrollProgress = () => {
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const track = trackRef.current;
        const stage = stageRef.current;
        const content = stage?.querySelector('.hero-content');
        if (!track || !stage || !content) {
          return;
        }

        const trackBounds = track.getBoundingClientRect();
        const stageHeight = stage.getBoundingClientRect().height;
        const scrollDistance = Math.max(1, track.offsetHeight - stageHeight);
        const stickyTop = Number.parseFloat(window.getComputedStyle(stage).top) || 0;
        const progress = Math.min(
          1,
          Math.max(0, (stickyTop - trackBounds.top) / scrollDistance)
        );
        const clampProgress = (value) => Math.min(1, Math.max(0, value));
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const motionScale = prefersReducedMotion ? 0 : 1;
        const nameY = -progress * stageHeight * 0.07 * motionScale;

        track.style.setProperty('--hero-progress', progress.toFixed(4));
        track.style.setProperty('--hero-name-y', `${nameY}px`);
        track.style.setProperty('--hero-name-scale', `${1 - progress * 0.48 * motionScale}`);
        track.style.setProperty(
          '--hero-name-opacity',
          `${1 - clampProgress((progress - 0.62) / 0.12)}`
        );
        track.style.setProperty('--hero-intro-opacity', `${1 - clampProgress(progress / 0.12)}`);
        track.style.setProperty('--hero-intro-y', `${-progress * 24 * motionScale}px`);
        track.style.setProperty('--hero-background-opacity', `${1 - progress * 0.78}`);
        track.style.setProperty('--hero-background-scale', `${1 - progress * 0.12 * motionScale}`);
        track.style.setProperty('--hero-background-z', `${-progress * 180 * motionScale}px`);
        track.style.setProperty('--hero-background-blur', `${progress * 3 * motionScale}px`);
        track.style.setProperty('--hero-content-scale', `${1 + progress * 0.16 * motionScale}`);
        track.style.setProperty('--hero-content-z', `${progress * 120 * motionScale}px`);
        track.style.setProperty(
          '--hero-tech-group-opacity',
          `${prefersReducedMotion ? 1 : 1 - clampProgress((progress - 0.76) / 0.14)}`
        );
        content.style.pointerEvents = progress > 0.18 ? 'none' : 'auto';

        const nameFrame = stage.querySelector('.hero-name-frame');
        if (nameFrame && !prefersReducedMotion) {
          const minimumNameTop = stage.getBoundingClientRect().top + 12;
          const nameTop = nameFrame.getBoundingClientRect().top;
          if (nameTop < minimumNameTop) {
            track.style.setProperty('--hero-name-y', `${nameY + minimumNameTop - nameTop}px`);
          }
        }

        stage.querySelectorAll('.hero-tech-enter').forEach((element, index) => {
          const revealStart = 0.1 + index * 0.045;
          const rawProgress = clampProgress((progress - revealStart) / 0.05);
          const revealProgress = rawProgress * rawProgress * (3 - 2 * rawProgress);
          const side = index % 2 === 0 ? 1 : -1;
          const visibleProgress = prefersReducedMotion ? 1 : revealProgress;
          element.style.opacity = `${visibleProgress}`;
          element.style.transform = prefersReducedMotion
            ? 'none'
            : `translate3d(${side * (1 - revealProgress) * 120}px, ${(1 - revealProgress) * 14}px, 0) scale(${0.84 + revealProgress * 0.16})`;
          const floatingLogo = element.querySelector('.hero-tech-float');
          if (floatingLogo) {
            floatingLogo.style.animationPlayState =
              !prefersReducedMotion && revealProgress === 1 ? 'running' : 'paused';
          }
        });

      });
    };

    updateScrollProgress();
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    window.addEventListener('resize', updateScrollProgress);

    return () => {
      window.removeEventListener('scroll', updateScrollProgress);
      window.removeEventListener('resize', updateScrollProgress);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <div className="hero-scroll-track relative" id="hero" ref={trackRef}>
      <section
        className="hero-stage sticky top-[84px] isolate flex h-[calc(100svh-84px)] items-center justify-center overflow-hidden px-4"
        ref={stageRef}
        aria-label="Introduction"
      >
        <div
          className={`hero-backdrop pointer-events-none absolute inset-0 ${
            isDark ? 'hero-backdrop-dark' : 'hero-backdrop-light'
          }`}
          aria-hidden="true"
        />

        <div className="hero-content relative z-30 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
          <p
            className={`hero-intro-fade mb-2 text-sm font-semibold uppercase tracking-[0.24em] sm:text-base ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            Hi, I am
          </p>

          <div className="hero-name-frame hero-name-transition">
            <h1
              className="hero-name display-font max-w-full whitespace-nowrap text-[1.7rem] font-extrabold leading-tight sm:text-5xl md:text-6xl lg:text-7xl"
              aria-label="Himashi Rathnayake"
            >
              {Array.from('Himashi Rathnayake').map((letter, index) => (
                <span
                  className="hero-name-letter"
                  key={`${letter}-${index}`}
                  aria-hidden="true"
                  style={{ animationDelay: `${0.3 + index * 0.035}s` }}
                >
                  {letter === ' ' ? '\u00a0' : letter}
                </span>
              ))}
            </h1>
          </div>

          <div className="hero-intro-fade my-2 rounded-full bg-gradient-to-br from-amber-400 via-orange-400 to-cyan-400 p-[3px] shadow-[0_0_48px_rgba(56,189,248,0.2)] sm:my-3">
            <img
              className="h-32 w-32 rounded-full border-4 border-white/90 object-cover object-[50%_18%] sm:h-40 sm:w-40"
              src={heroImage}
              alt="Himashi Rathnayake"
              width={160}
              height={160}
            />
          </div>

          <div
            className={`hero-intro-fade display-font min-h-[2.25rem] text-xl font-bold sm:min-h-[2.75rem] sm:text-2xl md:text-3xl ${
              isDark ? 'text-slate-100' : 'text-slate-800'
            }`}
            aria-label="Web Developer, Mobile Developer, Flutter Developer, AI Solutions Developer"
          >
            <TypeAnimation
              sequence={roles}
              wrapper="span"
              speed={48}
              repeat={Infinity}
              className="type-animation-color"
            />
          </div>

          <p
            className={`hero-intro-fade mt-2 text-base font-medium sm:text-lg ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            Always Learning, Always Improving
          </p>

          <div className="hero-intro-fade mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href="#project"
              className="rounded-xl bg-gradient-to-r from-amber-400 via-orange-400 to-cyan-400 px-6 py-3 font-bold text-slate-900 shadow-lg transition duration-200 hover:-translate-y-1 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
            >
              View My Projects
            </a>
            <a
              href="#contact"
              className={`rounded-xl border px-6 py-3 font-bold transition duration-200 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 ${
                isDark
                  ? 'border-slate-500 text-slate-100 hover:border-cyan-300 hover:bg-slate-800/70'
                  : 'border-slate-400 text-slate-800 hover:border-cyan-600 hover:bg-white/70'
              }`}
            >
              Contact Me
            </a>
          </div>
        </div>

        <ul className="hero-tech-scroll hero-tech-grid" aria-label="Technology stack">
          {heroSkills.map((skill, index) => (
            <li
              className="hero-tech-enter"
              key={skill.name}
              style={{
                '--hero-tech-float-delay': `${index * 0.12}s`,
                '--tech-accent': skillAccents[skill.name] || '#38bdf8',
              }}
              title={skill.name}
            >
              <div className="hero-tech-float">
                <div className="hero-tech-tile">
                  <img src={skill.icon} alt={skill.name} width={36} height={36} />
                  <span className="hero-tech-label">{skill.name}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>

      </section>
    </div>
  );
};

export default Hero;
