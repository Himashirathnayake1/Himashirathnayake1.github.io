import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import projects from '../data/projects';
import { useTheme } from '../context/ThemeContext';

const Project = () => {
  const { isDark } = useTheme();
  const [activePreview, setActivePreview] = useState(null);
  const featuredProject = projects.find((project) => project.featured && project.live);

  return (
    <section
      className={`my-10 px-4 py-10 sm:py-16 ${
        isDark
          ? 'bg-gradient-to-br from-slate-900/75 via-slate-900/55 to-rose-950/25'
          : 'bg-gradient-to-br from-white via-orange-50 to-rose-50'
      }`}
      id="project"
    >
      <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start" data-aos="fade-up">
          <p className={`text-xs font-semibold uppercase tracking-[0.24em] ${isDark ? 'text-amber-300' : 'text-orange-700'}`}>
            Selected Work
          </p>
          <h2 className="display-font primary-color mt-3 text-5xl font-bold leading-none sm:text-6xl md:text-7xl">
            Projects
          </h2>
          <p className={`mt-6 max-w-md text-base leading-relaxed sm:text-lg ${isDark ? 'text-slate-300' : 'text-slate-800'}`}>
            A selection of mobile and web projects built across language learning, AI, finance, and community.
          </p>
          {featuredProject && (
            <a
              className={`mt-8 inline-flex items-center gap-3 rounded-full border px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] transition-all duration-300 hover:-translate-y-0.5 ${
                isDark
                  ? 'border-amber-400/70 text-slate-100 hover:bg-amber-400/10'
                  : 'border-orange-500/70 text-slate-900 hover:bg-orange-100/70'
              }`}
              href={featuredProject.live}
              target="_blank"
              rel="noopener noreferrer"
            >
              {featuredProject.liveLabel || 'View featured project'}
              <span aria-hidden="true">→</span>
            </a>
          )}
        </div>

        <div className="min-w-0" data-aos="fade-up" data-aos-delay="100">
          {projects.map((project, index) => {
            const isPreviewActive = activePreview === index;

            return (
              <article
                className={`project-list-row group relative border-t transition-colors duration-300 last:border-b ${
                  isDark
                    ? 'border-slate-600/70 hover:bg-slate-800/60'
                    : 'border-orange-300/70 hover:bg-orange-100/70'
                }`}
                key={project.slug}
                onMouseEnter={() => setActivePreview(index)}
                onMouseLeave={() => setActivePreview(null)}
                onFocus={() => setActivePreview(index)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setActivePreview(null);
                  }
                }}
              >
                <Link
                  className="grid min-h-[112px] grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-3 gap-y-2 px-2 py-5 sm:px-4 md:min-h-[132px] md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,12rem)] md:gap-x-5"
                  to={`/project/${project.slug}`}
                  aria-label={`${String(index + 1).padStart(2, '0')}. ${project.title}. Technologies: ${project.stack.join(', ')}`}
                >
                  <span className={`row-span-2 font-mono text-lg font-semibold md:row-span-1 ${isDark ? 'text-amber-300' : 'text-orange-700'}`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={`min-w-0 text-xl font-bold tracking-tight transition-colors duration-300 sm:text-2xl ${
                    isDark
                      ? 'text-slate-100 group-hover:text-amber-200'
                      : 'text-slate-950 group-hover:text-orange-700'
                  }`}>
                    {project.title}
                  </span>
                  <span
                    className={`col-start-2 text-[0.65rem] font-semibold uppercase leading-relaxed tracking-[0.1em] md:col-start-3 md:text-right ${
                      isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}
                    title={project.stack.join(' · ')}
                  >
                    {project.stack.join(' · ')}
                  </span>
                </Link>

                <div
                  aria-hidden="true"
                  className={`project-row-preview pointer-events-none absolute right-[8%] top-1/2 z-10 hidden w-[min(320px,42vw)] -translate-y-1/2 overflow-hidden rounded-2xl border shadow-2xl transition-all duration-300 md:block ${
                    isDark ? 'border-slate-500/70 shadow-black/40' : 'border-white/80 shadow-orange-900/20'
                  } ${isPreviewActive ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
                >
                  <img
                    className="aspect-[16/10] w-full object-cover"
                    src={project.image}
                    alt=""
                    loading="lazy"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Project;
