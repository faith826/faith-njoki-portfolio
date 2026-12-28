import { useEffect, useState } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import {
  DEFAULT_EXPERIENCE_ITEMS,
  DEFAULT_PROFILE_META,
  DEFAULT_PROJECTS,
  DEFAULT_TIMELINE_ITEMS,
  EditableProfileMeta,
  ExperienceItem,
  PageId,
  PlatformProject,
  TimelineEntry,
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

const STORAGE_KEYS = {
  projects: 'faith_njoki_portfolio_projects_v1',
  experience: 'faith_njoki_portfolio_experience_v1',
  timeline: 'faith_njoki_portfolio_timeline_v2',
  profile: 'faith_njoki_portfolio_profile_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App({ currentPage = 'home' }: AppProps) {
  const [projects, setProjects] = useState<PlatformProject[]>(() =>
    loadFromStorage(STORAGE_KEYS.projects, DEFAULT_PROJECTS)
  );
  const [experienceItems, setExperienceItems] = useState<ExperienceItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.experience, DEFAULT_EXPERIENCE_ITEMS)
  );
  const [timelineItems, setTimelineItems] = useState<TimelineEntry[]>(() =>
    loadFromStorage(STORAGE_KEYS.timeline, DEFAULT_TIMELINE_ITEMS)
  );
  const [profileMeta, setProfileMeta] = useState<EditableProfileMeta>(() => {
    const stored = loadFromStorage<Partial<EditableProfileMeta>>(
      STORAGE_KEYS.profile,
      {}
    );
    const merged: EditableProfileMeta = {
      ...DEFAULT_PROFILE_META,
      ...stored,
    };
    if (!stored.email || stored.email === 'faith@fradynex.com') {
      merged.email = DEFAULT_PROFILE_META.email;
    }
    if (!stored.linkedinUrl || stored.linkedinUrl === 'https://www.linkedin.com') {
      merged.linkedinUrl = DEFAULT_PROFILE_META.linkedinUrl;
    }
    if (!stored.whatsappNumber) {
      merged.whatsappNumber = DEFAULT_PROFILE_META.whatsappNumber;
    }
    return merged;
  });

  const [showBackToTop, setShowBackToTop] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [startProjectEdit, setStartProjectEdit] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  // Persist user refinements to localStorage across all pages
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [projects]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.experience,
        JSON.stringify(experienceItems)
      );
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [experienceItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.timeline,
        JSON.stringify(timelineItems)
      );
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [timelineItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profileMeta));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [profileMeta]);

  // Open deep-linked project modal when arriving at projects.html?project=<id>
  useEffect(() => {
    if (currentPage !== 'projects') return;
    const params = new URLSearchParams(window.location.search);
    const projectParam = params.get('project');
    if (projectParam && projects.some((p) => p.id === projectParam)) {
      setSelectedProjectId(projectParam);
      setStartProjectEdit(false);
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

  const handleOpenProject = (project: PlatformProject, edit = false) => {
    setSelectedProjectId(project.id);
    setStartProjectEdit(edit);
  };

  const handleSaveProject = (updated: PlatformProject) => {
    setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleResetProject = (projectId: string) => {
    const original = DEFAULT_PROJECTS.find((p) => p.id === projectId);
    if (!original) return;
    setProjects((prev) => prev.map((p) => (p.id === projectId ? original : p)));
  };

  const handleUpdateExperienceItem = (updated: ExperienceItem) => {
    setExperienceItems((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
  };

  const handleSaveTimelineItem = (entry: TimelineEntry) => {
    setTimelineItems((prev) =>
      prev.map((item) => (item.id === entry.id ? entry : item))
    );
  };

  const handleAddTimelineItem = (entry: TimelineEntry) => {
    setTimelineItems((prev) => [entry, ...prev]);
  };

  const handleDeleteTimelineItem = (id: string) => {
    setTimelineItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetTimeline = () => {
    setTimelineItems(DEFAULT_TIMELINE_ITEMS);
  };

  const handleUpdatePortrait = (dataUrl: string | null) => {
    setProfileMeta((prev) => ({ ...prev, customPortraitDataUrl: dataUrl }));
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
              onUpdatePortrait={handleUpdatePortrait}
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
              description="Hands-on software development across Fradynex Solutions LTD platforms, creative practice, and an editable timeline you can refine anytime."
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
            <ExperienceSection
              experienceItems={experienceItems}
              onUpdateExperienceItem={handleUpdateExperienceItem}
              timelineItems={timelineItems}
              onSaveTimelineItem={handleSaveTimelineItem}
              onAddTimelineItem={handleAddTimelineItem}
              onDeleteTimelineItem={handleDeleteTimelineItem}
              onResetTimeline={handleResetTimeline}
            />
          </>
        )}

        {currentPage === 'contact' && (
          <>
            <PageBanner
              pageLabel="Contact"
              title="Let's Connect & Build Together"
              description="Reach out directly for software engineering collaborations, AI application development, or platform inquiries."
            />
            <ContactSection
              profileMeta={profileMeta}
              onUpdateProfileMeta={setProfileMeta}
            />
          </>
        )}
      </main>

      <Footer currentPage={currentPage} showBackToTop={showBackToTop} />

      <ProjectDetailModal
        project={selectedProject}
        allProjects={projects}
        initialEditing={startProjectEdit}
        onClose={() => {
          setSelectedProjectId(null);
          setStartProjectEdit(false);
          if (window.location.search.includes('project=')) {
            window.history.replaceState({}, '', 'projects.html');
          }
        }}
        onSelectProject={(p) => {
          setSelectedProjectId(p.id);
          setStartProjectEdit(false);
        }}
        onSaveProject={handleSaveProject}
        onResetProject={handleResetProject}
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
