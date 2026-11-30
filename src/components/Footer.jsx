import React from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const Footer = () => {
  const { isDark } = useTheme();
  const year = new Date().getFullYear();

  const links = [
    {
      href: 'mailto:himashirathnayake182@gmail.com',
      label: 'himashirathnayake182@gmail.com',
      icon: FiMail,
      iconStyle: isDark
        ? 'border-amber-400/40 bg-amber-400/10 text-amber-300'
        : 'border-orange-300 bg-orange-50 text-orange-700',
    },
    {
      href: 'https://www.linkedin.com/in/himashi-rathnayake-118961290/',
      label: 'LinkedIn',
      icon: FiLinkedin,
      iconStyle: isDark
        ? 'border-cyan-400/40 bg-cyan-400/10 text-cyan-300'
        : 'border-cyan-300 bg-cyan-50 text-cyan-700',
      external: true,
    },
    {
      href: 'https://github.com/Himashirathnayake1',
      label: 'GitHub',
      icon: FiGithub,
      iconStyle: isDark
        ? 'border-slate-500 bg-slate-800 text-slate-200'
        : 'border-slate-300 bg-slate-100 text-slate-800',
      external: true,
    },
  ];

  return (
    <footer className="px-4 pb-4 pt-12 sm:pt-16">
      <div
        className={`relative mx-auto max-w-[1600px] overflow-hidden rounded-[2rem] border px-5 py-12 text-center sm:rounded-[2.5rem] sm:px-8 sm:py-16 md:py-20 ${
          isDark
            ? 'border-slate-700/70 bg-gradient-to-br from-slate-900 via-slate-800 to-rose-950/70'
            : 'border-orange-100 bg-gradient-to-br from-orange-100 via-rose-50 to-orange-100'
        }`}
      >
        <div
          className="pointer-events-none absolute -left-20 top-1/4 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-20 top-1/3 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative">
          <h2 className="display-font primary-color text-4xl font-extrabold tracking-tight sm:text-5xl md:text-7xl">
            Himashi Rathnayake
          </h2>
          <p className={`mt-3 text-lg sm:text-xl md:text-2xl ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
            Aspiring Associate Software Engineer
          </p>

          <nav
            aria-label="Contact links"
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4"
          >
            {links.map(({ href, label, icon: Icon, iconStyle, external }) => (
              <a
                className={`inline-flex min-h-[58px] max-w-full items-center gap-3 rounded-full border px-5 py-2.5 text-sm font-medium shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:text-base ${
                  isDark
                    ? 'border-slate-600/80 bg-slate-900/70 text-slate-100 hover:border-amber-300/70 hover:bg-slate-800'
                    : 'border-slate-300/80 bg-white/90 text-slate-900 hover:border-orange-400/70 hover:bg-white'
                }`}
                href={href}
                key={label}
                rel={external ? 'noopener noreferrer' : undefined}
                target={external ? '_blank' : undefined}
              >
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${iconStyle}`}>
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className={label.includes('@') ? 'break-all sm:break-normal' : ''}>
                  {label}
                </span>
              </a>
            ))}
          </nav>
        </div>

        <div className={`relative mt-8 border-t pt-6 text-sm ${isDark ? 'border-slate-600/70 text-slate-400' : 'border-orange-200/80 text-slate-600'}`}>
          © {year} Himashi Rathnayake <span className="px-1">•</span> All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
