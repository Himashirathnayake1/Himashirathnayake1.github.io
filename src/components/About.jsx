import React from 'react';
import { FiCode, FiSmartphone, FiMic, FiDatabase } from 'react-icons/fi';
import aboutimage from '../assets/about.jpg';
import { useTheme } from '../context/ThemeContext';

const About = () => {
  const { isDark } = useTheme();

  const services = [
    {
      title: 'Web Development',
      description: 'Building responsive websites and dashboards with modern technologies.',
      icon: FiCode,
    },
    {
      title: 'Mobile App Development',
      description: 'Creating cross-platform mobile applications with modern frameworks.',
      icon: FiSmartphone,
    },
    {
      title: 'AI Integration',
      description: 'Integrating AI capabilities into applications for enhanced functionality.',
      icon: FiMic,
    },
    {
      title: 'API & Backend Development',
      description: 'Connecting applications through REST APIs, databases, and secure data flows.',
      icon: FiDatabase,
    },
  ];

  return (
    <section className="max-w-[1200px] mx-auto my-10 px-4" id="about">
      <div className="section-shell rounded-3xl p-6 md:p-10 md:grid md:grid-cols-2 gap-8 items-center">
        <div className="text-left" data-aos="fade-right">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Profile</p>
          <h2 className="display-font text-3xl md:text-4xl font-bold mt-2 primary-color">About Me</h2>
          <p className="text-base lg:text-lg leading-relaxed text-slate-300 mt-5">
I am a Software Developer passionate about building cross-platform mobile, web, and AI-powered applications. I focus on creating clean, scalable, and user-friendly digital solutions with modern technologies. I enjoy solving real-world problems and continuously improving my development skills.
          </p>

          <div className="mt-8">
            <h3 className={`display-font text-xl font-bold mb-4 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              What I&apos;m Doing
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {services.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className={`group rounded-xl border p-4 transition-all duration-300 hover:-translate-y-1 ${
                      isDark
                        ? 'border-slate-700 bg-slate-900/50 hover:border-cyan-400/60 hover:shadow-[0_16px_40px_rgba(34,211,238,0.10)]'
                        : 'border-slate-200 bg-white/70 shadow-sm hover:border-cyan-500/50 hover:shadow-[0_16px_40px_rgba(14,116,144,0.10)]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 group-hover:scale-105 ${
                          isDark
                            ? 'border-amber-400/30 bg-slate-950/40 text-amber-400'
                            : 'border-amber-300/60 bg-amber-50 text-amber-600'
                        }`}
                      >
                        <Icon size={22} />
                      </div>
                      <div>
                        <h4 className={`font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                          {item.title}
                        </h4>
                        <p className={`mt-1 text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div data-aos="fade-left" className="flex justify-center">
          <img
            className="mx-auto rounded-2xl border border-slate-700 shadow-xl"
            src={aboutimage}
            alt="About Himashi Rathnayake"
            width={380}
            height={420}
          />
        </div>
      </div>
    </section>
  );
};

export default About;
