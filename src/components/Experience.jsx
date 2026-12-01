import React from 'react';
import { FaBriefcase } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

const Experience = () => {
  const { isDark } = useTheme();
  const experiences = [
    {
      title: 'Intern Software Engineer — Shield Technologies (Pvt) Ltd',
      year: '2025',
      responsibilities: [
        'Developed Flutter apps with responsive interfaces, dynamic theming, and Firebase integration.',
        'Contributed to BeautyQatar and Rimotkiii.',
        'Collaborated through GitHub, Figma prototyping, and structured documentation.',
      ],
    },
    {
      title: 'Intern Software Engineer — Ideacipher (Pvt) Ltd',
      year: '2026',
      responsibilities: [
        'Developed and maintained cross-platform Flutter applications integrated with REST APIs.',
        'Integrated Firebase services and AI voice features using Agora RTC, Deepgram, and Gemini LLM.',
      ],
    },
  ];

  return (
    <section
      className={`my-12 bg-gradient-to-br py-12 sm:py-16 ${
        isDark
          ? 'from-slate-950/50 via-slate-900/30 to-slate-800/40'
          : 'from-orange-50/60 via-white/20 to-cyan-50/60'
      }`}
      id="experience"
    >
      <div className="mx-auto max-w-[1200px] px-4">
        <div data-aos="fade-up">
          <p className={`text-xs uppercase tracking-[0.2em] ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Career
          </p>
          <h2 className={`display-font mt-2 text-3xl font-bold md:text-4xl ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            Work Experience
          </h2>
        </div>

        <div className="mt-6 space-y-6">
          {experiences.map((experience, index) => (
            <article
              className={`group rounded-xl border p-5 shadow-xl transition-all duration-300 hover:-translate-y-1 sm:p-6 md:w-[74%] ${
                index === 1 ? 'md:ml-auto' : ''
              } ${
                isDark
                  ? 'border-slate-700/80 bg-slate-900/85 hover:border-cyan-400/60 hover:shadow-[0_18px_45px_rgba(34,211,238,0.12)]'
                  : 'border-slate-200 bg-white/90 hover:border-cyan-500/50 hover:shadow-[0_18px_45px_rgba(14,116,144,0.12)]'
              }`}
              key={experience.title}
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <div className="flex items-start gap-4">
                <FaBriefcase className="mt-1 shrink-0 text-2xl text-amber-400 transition-transform duration-300 group-hover:scale-110" />
                <div className="min-w-0">
                  <h3 className={`text-lg font-bold leading-snug sm:text-xl ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                    {experience.title}
                  </h3>
                  <p className={`mt-1 text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {experience.year}
                  </p>
                  <ul className={`mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed sm:text-base ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    {experience.responsibilities.map((responsibility) => (
                      <li key={responsibility}>{responsibility}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
