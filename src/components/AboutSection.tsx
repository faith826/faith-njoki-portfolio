import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  ABOUT_ENGINEERING_IMAGE,
  ABOUT_INNOVATION_IMAGE,
} from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const [img1Error, setImg1Error] = useState(false);
  const [img2Error, setImg2Error] = useState(false);

  return (
    <section id="about" className="py-20 lg:py-24 bg-white border-b border-[#E6E8EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: ProMan-inspired Editorial About Biography */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#5A3EC8] mb-2">About Me</p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#12141D] tracking-tight leading-tight">
              Software Engineering Driven by Practical Impact
            </h2>

            <div className="mt-6 space-y-4 text-[15px] sm:text-base text-[#525866] leading-relaxed">
              <p>
                I am a <strong className="font-semibold text-[#12141D]">Software Engineer</strong> and
                Digital Innovator passionate about designing, developing, and deploying software
                solutions that address real-world challenges across businesses, organisations, and
                communities.
              </p>
              <p>
                My software engineering journey centres on turning practical operational needs into
                structured web applications, database-driven systems, and intuitive digital
                platforms. Alongside core engineering, I actively work on Artificial Intelligence
                development and integration—applying intelligent features where they bring clarity
                and measurable value to end users.
              </p>
              <p>
                Through <strong className="font-semibold text-[#12141D]">Fradynex Solutions LTD</strong>,
                I have participated in developing diverse digital platforms spanning business
                operations, human resource management, two-in-one business and personal financial
                management, environmental restoration monitoring, and digital resource accessibility.
              </p>
              <p>
                My engineering work is complemented by a creative background in graphic design and
                visual communication through Stalwart Graphics—giving me a balanced perspective on
                both robust technical architecture and thoughtful user presentation.
              </p>
            </div>

            {/* ProMan-inspired clean checkmark highlights */}
            <ul className="mt-7 space-y-3">
              {[
                'Software Engineering at the core — building scalable web and database-driven systems',
                'Applied AI integration designed to simplify workflows and financial insights',
                'Creative visual sensibility bridging engineering precision with clear design',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm sm:text-[15px] text-[#12141D]">
                  <CheckCircle2
                    className="w-5 h-5 text-[#5A3EC8] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="projects.html"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#5A3EC8] hover:bg-[#482FB0] rounded-lg transition-colors whitespace-nowrap"
              >
                Explore Featured Platforms
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="expertise.html"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#12141D] bg-white border border-[#D7DAE2] hover:border-[#5A3EC8] hover:text-[#5A3EC8] rounded-lg transition-colors whitespace-nowrap"
              >
                View Core Expertise
              </a>
            </div>
          </div>

          {/* Right Column: ProMan 2-Photo Grid + Truthful Practice Highlights */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden border border-[#E6E8EE] bg-[#F7F8FA] aspect-[4/3]">
                {!img1Error ? (
                  <img
                    src={ABOUT_ENGINEERING_IMAGE}
                    alt="Software engineering workstation and structured code architecture"
                    referrerPolicy="no-referrer"
                    onError={() => setImg1Error(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[#F4F1FD]">
                    <span className="font-display text-sm font-semibold text-[#5A3EC8]">
                      Software Engineering Workspace
                    </span>
                  </div>
                )}
              </div>

              <div className="rounded-xl overflow-hidden border border-[#E6E8EE] bg-[#F7F8FA] aspect-[4/3]">
                {!img2Error ? (
                  <img
                    src={ABOUT_INNOVATION_IMAGE}
                    alt="Digital product wireframing and graphic design planning desk"
                    referrerPolicy="no-referrer"
                    onError={() => setImg2Error(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[#FEF4D9]">
                    <span className="font-display text-sm font-semibold text-[#12141D]">
                      Digital Innovation &amp; Design
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Truthful qualitative highlights mirroring ProMan's lower-right About blocks */}
            <div className="mt-8 space-y-6">
              <div className="pb-6 border-b border-[#E6E8EE]">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-3xl font-extrabold text-[#5A3EC8] tabular-nums">
                    07
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#12141D]">
                    Featured Digital Platforms
                  </h3>
                </div>
                <p className="mt-2 text-sm text-[#525866] leading-relaxed">
                  Showcasing practical platforms developed through or associated with Fradynex
                  Solutions LTD and Stalwart Graphics—across business operations, HR, accounting &amp;
                  PFM, restoration monitoring, information access, AI, and visual design.
                </p>
              </div>

              <div>
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-3xl font-extrabold text-[#12141D]">
                    Core
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#12141D]">
                    Software Engineering · AI · Visual Craft
                  </h3>
                </div>
                <p className="mt-2 text-sm text-[#525866] leading-relaxed">
                  Software Engineering leads every initiative—supported by Artificial Intelligence
                  development for smart capabilities and Graphic Design for cohesive, accessible
                  digital experiences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
