import { useEffect, useState } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import {
  DEFAULT_EXPERIENCE_ITEMS,
  DEFAULT_PROFILE_META,
  DEFAULT_PROJECTS,
  DEFAULT_TIMELINE_ITEMS,
  PageId,
  PlatformProject,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageBanner } from './components/PageBanner';
import { HeroSection } from './components/HeroSection';
import { HomeFeaturedPreview } from './components/HomeFeaturedPreview';
import { AboutSection } from './components/AboutSection';
import { FradynexSection } from './components/FradynexSection';
import {
  ExperienceSection,
  ExpertiseSection,
} from './components/ExpertiseAndExperience';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactAndFooter';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { CvModal } from './components/CvModal';

interface AppProps {
  currentPage?: PageId;
}

export default function App({ currentPage = 'home' }: AppProps) {
  const projects = DEFAULT_PROJECTS;
  const experienceItems = DEFAULT_EXPERIENCE_ITEMS;
  const timelineItems = DEFAULT_TIMELINE_ITEMS;
  const profileMeta = DEFAULT_PROFILE_META;

  const [showBackToTop, setShowBackToTop] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  // Open deep-linked project modal when arriving at projects.html?project=<id>
  useEffect(() => {
    if (currentPage !== 'projects') return;
    const params = new URLSearchParams(window.location.search);
    const projectParam = params.get('project');
    if (projectParam && projects.some((p) => p.id === projectParam)) {
      setSelectedProjectId(projectParam);
    }
  }, [currentPage, projects]);

  // Back-to-top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 320);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const selectedProject =
    projects.find((p) => p.id === selectedProjectId) ?? null;

  const handleOpenProject = (project: PlatformProject) => {
    setSelectedProjectId(project.id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#12141D]">
      <Navbar currentPage={currentPage} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            <HeroSection
              profileMeta={profileMeta}
              onOpenCv={() => setCvModalOpen(true)}
            />
            <HomeFeaturedPreview projects={projects} />
          </>
        )}

        {currentPage === 'about' && (
          <>
            <PageBanner
              pageLabel="About"
              title="About Faith Njoki"
              description="Software Engineer, AI Developer, Digital Innovator, and Graphic Designer committed to building functional, scalable technology solutions."
              action={
                <button
                  type="button"
                  onClick={() => setCvModalOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#5A3EC8] hover:bg-[#482FB0] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  View / Download CV
                </button>
              }
            />
            <AboutSection />
            <FradynexSection projects={projects} />
            <section className="py-16 lg:py-20 bg-[#F7F8FA]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl mb-10">
                  <p className="text-sm font-semibold text-[#5A3EC8] mb-2">
                    Interests &amp; Background
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#12141D] tracking-tight">
                    What Guides My Work in Technology
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      index: '01',
                      title: 'Practical Problem Solving',
                      body: 'Focusing on real operational needs—from HR workforce administration and financial clarity to field-based environmental restoration monitoring.',
                    },
                    {
                      index: '02',
                      title: 'Responsible AI Innovation',
                      body: 'Exploring how Artificial Intelligence can make software clearer and more useful for everyday business owners, teams, and communities.',
                    },
                    {
                      index: '03',
                      title: 'Creative & Visual Clarity',
                      body: 'Drawing on graphic design and branding experience from Stalwart Graphics to ensure technical products remain approachable and intuitive.',
                    },
                  ].map((item) => (
                    <div
                      key={item.index}
                      className="bg-white rounded-xl border border-[#E6E8EE] p-6"
                    >
                      <p className="font-mono text-xs text-[#5A3EC8] mb-2">{item.index}</p>
                      <h3 className="font-display text-lg font-bold text-[#12141D]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#525866] leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-10 flex flex-wrap items-center gap-3.5">
                  <a
                    href="experience.html"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#5A3EC8] hover:bg-[#482FB0] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    View My Experience
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="contact.html"
                    className="inline-flex items-center px-5 py-3 rounded-lg bg-white border border-[#D7DAE2] hover:border-[#5A3EC8] text-sm font-semibold text-[#12141D] hover:text-[#5A3EC8] transition-colors whitespace-nowrap"
                  >
                    Let&apos;s Connect
                  </a>
                </div>
              </div>
            </section>
          </>
        )}

        {currentPage === 'expertise' && (
          <>
            <PageBanner
              pageLabel="Expertise"
              title="Engineering Capabilities & Technical Focus"
              description="Software Engineering is my primary discipline—supported by AI Development, Web Applications, Database Systems, Digital Product Development, and Graphic Design."
              action={
                <a
                  href="contact.html"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#5A3EC8] hover:bg-[#482FB0] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Discuss a Project
                </a>
              }
            />
            <ExpertiseSection />
          </>
        )}

        {currentPage === 'projects' && (
          <>
            <PageBanner
              pageLabel="Projects"
              title="Seven Featured Digital Platforms"
              description="Explore the digital platforms I have developed through, contributed to, or been associated with across Fradynex Solutions LTD and Stalwart Graphics."
              action={
                <a
                  href="https://fradynex.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-[#D7DAE2] hover:border-[#5A3EC8] text-sm font-semibold text-[#12141D] hover:text-[#5A3EC8] transition-colors whitespace-nowrap"
                >
                  Fradynex Solutions LTD ↗
                </a>
              }
            />
            <ProjectsSection
              projects={projects}
              onOpenProject={handleOpenProject}
            />
          </>
        )}

        {currentPage === 'experience' && (
          <>
            <PageBanner
              pageLabel="Experience"
              title="Practical Experience & Digital Innovation Journey"
              description="Hands-on software development across Fradynex Solutions LTD platforms, creative practice, and career timeline."
              action={
                <button
                  type="button"
                  onClick={() => setCvModalOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#5A3EC8] hover:bg-[#482FB0] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  Download CV Summary
                </button>
              }
            />
            <ExperienceSection timelineItems={timelineItems} />
          </>
        )}

        {currentPage === 'contact' && (
          <>
            <PageBanner
              pageLabel="Contact"
              title="Let's Connect & Build Together"
              description="Reach out directly for software engineering collaborations, AI application development, or platform inquiries."
            />
            <ContactSection profileMeta={profileMeta} />
          </>
        )}
      </main>

      <Footer currentPage={currentPage} showBackToTop={showBackToTop} />

      <ProjectDetailModal
        project={selectedProject}
        allProjects={projects}
        onClose={() => {
          setSelectedProjectId(null);
          if (window.location.search.includes('project=')) {
            window.history.replaceState({}, '', 'projects.html');
          }
        }}
        onSelectProject={(p) => {
          setSelectedProjectId(p.id);
        }}
      />

      <CvModal
        open={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        projects={projects}
        experienceItems={experienceItems}
        profileMeta={profileMeta}
      />
    </div>
  );
}
