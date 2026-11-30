import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaBullseye, FaInfoCircle, FaListAlt, FaTools, FaUsers } from 'react-icons/fa';
import { FiArrowLeft, FiExternalLink } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import projects from '../data/projects';

const ProjectDemo = () => {
  const { slug } = useParams();
  const { isDark } = useTheme();
  const project = projects.find((item) => item.slug === slug);

  const cardClass = `section-shell rounded-2xl p-5 sm:p-7 ${
    isDark ? 'text-slate-100' : 'text-slate-900'
  }`;
  const mutedTextClass = isDark ? 'text-slate-300' : 'text-slate-600';
  const sectionHeadingClass = `display-font flex items-center gap-3 text-xl font-bold sm:text-2xl ${
    isDark ? 'text-slate-100' : 'text-slate-900'
  }`;

  if (!project) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4">
        <div className="section-shell max-w-lg rounded-3xl p-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
            Project not found
          </p>
          <h1 className="display-font mt-3 text-3xl font-bold primary-color">
            This project isn&apos;t available
          </h1>
          <Link
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-cyan-400 px-5 py-3 font-semibold text-slate-900 transition-transform hover:-translate-y-0.5"
            to="/"
          >
            <FiArrowLeft aria-hidden="true" />
            Back to portfolio
          </Link>
        </div>
      </main>
    );
  }

  const aboutParagraphs = project.details.about
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .split(/\n\s*\n/);

  return (
    <main className={`min-h-screen px-4 pb-16 pt-6 sm:pt-10 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
      <div className="pointer-events-none fixed -left-24 top-1/4 -z-10 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="pointer-events-none fixed -right-24 top-2/3 -z-10 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="mx-auto max-w-[1200px]">
        <Link
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
            isDark
              ? 'border-slate-600 text-slate-200 hover:border-amber-400/70 hover:text-amber-300'
              : 'border-slate-300 text-slate-700 hover:border-orange-400 hover:text-orange-700'
          }`}
          to="/"
        >
          <FiArrowLeft aria-hidden="true" />
          Back to projects
        </Link>

        <section className="grid items-center gap-8 py-10 md:py-14 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
          <div>
            <p className={`text-xs font-semibold uppercase tracking-[0.24em] ${isDark ? 'text-amber-300' : 'text-orange-700'}`}>
              Project overview
            </p>
            <h1 className="display-font mt-3 text-4xl font-extrabold leading-tight primary-color sm:text-5xl md:text-6xl">
              {project.title}
            </h1>
            {project.organization && (
              <p className={`mt-3 text-sm font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {project.organization}
              </p>
            )}
            <p className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${mutedTextClass}`}>
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((technology) => (
                <span
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                    isDark
                      ? 'border-slate-600 bg-slate-800/70 text-slate-200'
                      : 'border-orange-200 bg-white/80 text-slate-700'
                  }`}
                  key={technology}
                >
                  {technology}
                </span>
              ))}
            </div>

            {project.live && (
              <a
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-cyan-400 px-5 py-3 font-bold text-slate-900 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                href={project.live}
                rel="noopener noreferrer"
                target="_blank"
              >
                {project.liveLabel || 'View live project'}
                <FiExternalLink aria-hidden="true" />
              </a>
            )}
          </div>

          <div className={`overflow-hidden rounded-3xl border shadow-2xl ${
            isDark ? 'border-slate-700 shadow-black/30' : 'border-white shadow-orange-900/10'
          }`}>
            <img
              className="aspect-[16/11] w-full object-cover"
              src={project.image}
              alt={`${project.title} preview`}
            />
          </div>
        </section>

        <section aria-labelledby="project-demo-heading" className="mt-2">
          <h2
            className="display-font mb-4 text-2xl font-bold primary-color sm:text-3xl"
            id="project-demo-heading"
          >
            Project demo
          </h2>
          <div className={cardClass}>
            {project.demoFile ? (
              <div className="aspect-video overflow-hidden rounded-xl bg-black">
                <video className="h-full w-full object-contain" controls preload="metadata">
                  <source src={`/demo/${project.demoFile}`} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            ) : (
              <div className={`flex min-h-[10rem] items-center justify-center rounded-xl border border-dashed ${
                isDark ? 'border-slate-600 bg-slate-900/50' : 'border-orange-200 bg-orange-50/60'
              }`}>
                <p className={mutedTextClass}>Demo video coming soon.</p>
              </div>
            )}
          </div>
        </section>

        {project.details && (
          <section aria-label={`${project.title} details`} className="mt-8 grid gap-5 lg:grid-cols-2">
            <article className={cardClass}>
              <h2 className={sectionHeadingClass}>
                <FaInfoCircle className="shrink-0 text-amber-400" aria-hidden="true" />
                About
              </h2>
              <div className={`mt-4 space-y-3 leading-relaxed ${mutedTextClass}`}>
                {aboutParagraphs.map((paragraph, index) => (
                  <p key={`${index}-${paragraph}`}>{paragraph}</p>
                ))}
              </div>
            </article>

            <article className={cardClass}>
              <h2 className={sectionHeadingClass}>
                <FaListAlt className="shrink-0 text-cyan-400" aria-hidden="true" />
                Key features
              </h2>
              <ul className={`mt-4 space-y-3 ${mutedTextClass}`}>
                {project.details.features.map((feature) => (
                  <li className="flex items-start gap-3" key={feature}>
                    <span className="mt-1 text-amber-400" aria-hidden="true">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className={cardClass}>
              <h2 className={sectionHeadingClass}>
                <FaTools className="shrink-0 text-emerald-400" aria-hidden="true" />
                Technologies
              </h2>
              <ul className={`mt-4 divide-y ${isDark ? 'divide-slate-700' : 'divide-slate-200'}`}>
                {project.details.technologies.map((technology) => (
                  <li
                    className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-4"
                    key={technology.name}
                  >
                    <span className={mutedTextClass}>{technology.name}</span>
                    <strong className={`sm:text-right ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                      {technology.value}
                    </strong>
                  </li>
                ))}
              </ul>
            </article>

            <article className={cardClass}>
              <h2 className={sectionHeadingClass}>
                <FaUsers className="shrink-0 text-violet-400" aria-hidden="true" />
                User roles
              </h2>
              <div className={`mt-4 space-y-5 ${mutedTextClass}`}>
                {Object.entries(project.details.userRoles).map(([role, items]) => (
                  <div key={role}>
                    <h3 className={`font-semibold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                      {role}
                    </h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5">
                      {items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>

            <article className={`${cardClass} lg:col-span-2`}>
              <h2 className={sectionHeadingClass}>
                <FaBullseye className="shrink-0 text-rose-400" aria-hidden="true" />
                Project objectives
              </h2>
              <ul className={`mt-4 grid gap-3 sm:grid-cols-2 ${mutedTextClass}`}>
                {project.details.objectives.map((objective) => (
                  <li className="flex items-start gap-3" key={objective}>
                    <span className="mt-1 text-amber-400" aria-hidden="true">•</span>
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </article>
          </section>
        )}
      </div>
    </main>
  );
};

export default ProjectDemo;
