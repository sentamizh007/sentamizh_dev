import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download } from 'lucide-react';
import { EXPERIENCE, EDUCATION, RESUME_URL, SITE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

/** Experience + education, filled from the resume. Edit EXPERIENCE / EDUCATION in src/data/portfolioData.ts. */
export const Experience: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none reverse' },
        })
        .fromTo('.exp-head', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' })
        .fromTo(
          '.exp-card',
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out' },
          '-=0.2'
        );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full text-gray-100 py-24 px-6 md:px-12 lg:px-20 flex flex-col items-center overflow-hidden border-t border-white/5"
    >
      <div className="exp-head flex flex-col items-center text-center mb-14 z-10">
        <span className="text-[#a31515] font-bold uppercase text-sm md:text-base tracking-[0.2em] mb-2">
          Experience &amp; Education
        </span>
        <h2 className="text-5xl md:text-7xl font-black tracking-tight uppercase text-white">RESUME.</h2>
        <div className="w-20 h-1.5 bg-[#a31515] mt-3 rounded-full" />
        <p className="mt-5 text-sm md:text-base text-gray-400">{SITE.location}</p>
        <a
          href={RESUME_URL}
          download
          className="glass-red mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-xs md:text-sm font-bold uppercase tracking-wider"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          Download Resume
        </a>
      </div>

      <div className="relative w-full max-w-6xl z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
        <div className="red-halo" aria-hidden="true" />

        {/* Experience */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <h3 className="exp-head text-xs md:text-base font-bold uppercase tracking-wider text-gray-500">Experience</h3>
          {EXPERIENCE.map((job) => (
            <article key={job.role} className="exp-card glass glass-panel-card relative rounded-3xl p-6 md:p-10">
              <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                <div>
                  <h4 className="text-xl md:text-3xl font-black text-white">{job.role}</h4>
                  <p className="text-red-400 font-bold text-sm md:text-lg mt-1">{job.company}</p>
                </div>
                <div className="md:text-right">
                  <span className="glass-chip inline-block px-3.5 py-1 rounded-full text-xs md:text-sm font-bold text-gray-200">
                    {job.period}
                  </span>
                  <p className="text-gray-500 text-xs md:text-sm mt-2">{job.location}</p>
                </div>
              </div>
              <ul className="mt-6 flex flex-col gap-3 list-none p-0 m-0">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3 text-gray-300 text-sm md:text-lg leading-relaxed">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#ff2a3b] shadow-[0_0_10px_#ff2a3b]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Education */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <h3 className="exp-head text-xs md:text-base font-bold uppercase tracking-wider text-gray-500">Education</h3>
          {EDUCATION.map((edu) => (
            <article key={edu.school} className="exp-card glass glass-grid-card relative rounded-3xl p-6 md:p-8">
              <span className="glass-chip inline-block px-3.5 py-1 rounded-full text-xs md:text-sm font-bold text-gray-200">
                {edu.period}
              </span>
              <h4 className="mt-4 text-lg md:text-2xl font-black text-white leading-tight">{edu.school}</h4>
              <p className="text-gray-400 text-sm md:text-base mt-2">{edu.degree}</p>
              <p className="text-red-400 font-black text-lg md:text-2xl mt-4">{edu.score}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
