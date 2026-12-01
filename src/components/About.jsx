import React from 'react';
import { FiCode, FiSmartphone, FiMic, FiDatabase } from 'react-icons/fi';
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
    <section className="mx-auto my-10 max-w-[1200px] px-4" id="about">
      <div className="p-6 md:p-10">
        <div className="text-center">
          <h2
            className="display-font mt-3 text-3xl font-bold primary-color md:text-5xl"
            data-aos="fade-up"
          >
            About Me
          </h2>
          <p
            className={`mx-auto mt-5 max-w-5xl text-base leading-relaxed lg:text-lg ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
            data-aos="fade-up"
            data-aos-delay="100"
          >
            I am a Software Developer passionate about building cross-platform mobile, web, and
            AI-powered applications. I focus on creating clean, scalable, and user-friendly digital
            solutions with modern technologies. I enjoy solving real-world problems and continuously
            improving my development skills.
          </p>

          <div className="mt-7 sm:mt-9">
            <h3
              className={`display-font mb-1 text-xl font-bold sm:text-2xl ${isDark ? 'text-slate-100' : 'text-slate-900'}`}
              data-aos="fade-up"
              data-aos-delay="200"
            >
              What I&apos;m Doing
            </h3>
            <p
              className={`mb-5 text-sm sm:text-base ${isDark ? 'text-slate-400' : 'text-slate-500'}`}
              data-aos="fade-up"
              data-aos-delay="250"
            >
              How I build and deliver
            </p>
            <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-2 xl:grid-cols-4">
              {services.map((item, index) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className={`group min-h-[190px] rounded-xl border p-4 transition-all duration-300 hover:-translate-y-1 sm:p-5 ${
                      isDark
                        ? 'border-slate-700 bg-slate-900/50 hover:border-cyan-400/60 hover:shadow-[0_16px_40px_rgba(34,211,238,0.10)]'
                        : 'border-slate-200 bg-white/70 shadow-sm hover:border-cyan-500/50 hover:shadow-[0_16px_40px_rgba(14,116,144,0.10)]'
                    }`}
                    data-aos="fade-up"
                    data-aos-delay={300 + index * 100}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 group-hover:scale-105 ${
                          isDark
                            ? 'border-amber-400/30 bg-slate-950/40 text-amber-400'
                            : 'border-amber-300/60 bg-amber-50 text-amber-600'
                        }`}
                      >
                        <Icon size={22} />
                      </div>
                      <div>
                        <h4 className={`font-bold leading-snug ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                          {item.title}
                        </h4>
                      </div>
                    </div>
                    <p className={`mt-3 pl-[3.75rem] text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
