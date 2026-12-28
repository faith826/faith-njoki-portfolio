import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Github,
  Globe,
  Linkedin,
  Mail,
  MessageCircle,
  Pencil,
  Send,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, EditableProfileMeta } from '../data/portfolioData';

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Zm-8.46 18.3h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.22-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.23c0-5.45 4.44-9.89 9.91-9.89 2.65 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.87-9.89 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
  </svg>
);

interface ContactSectionProps {
  profileMeta: EditableProfileMeta;
  onUpdateProfileMeta: (next: EditableProfileMeta) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  profileMeta,
  onUpdateProfileMeta,
}) => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const [editingLinks, setEditingLinks] = useState(false);
  const [metaDraft, setMetaDraft] = useState<EditableProfileMeta>(profileMeta);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setFormError('Please provide your name, email address, and message.');
      return;
    }
    setFormError(null);
    setSubmitted(true);
  };

  const handleSaveMeta = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfileMeta(metaDraft);
    setEditingLinks(false);
  };

  const mailtoHref = `mailto:${encodeURIComponent(profileMeta.email)}?subject=${encodeURIComponent(
    formState.subject || `Portfolio Inquiry from ${formState.name}`
  )}&body=${encodeURIComponent(
    `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
  )}`;

  const whatsappDirectUrl = buildWhatsAppUrl(profileMeta.whatsappNumber);
  const whatsappMessageUrl = buildWhatsAppUrl(
    profileMeta.whatsappNumber,
    `Hello Faith, my name is ${formState.name}${
      formState.subject ? ` regarding "${formState.subject}"` : ''
    }.\n\n${formState.message}\n\nEmail: ${formState.email}`
  );

  return (
    <section id="contact" className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Collaboration Invitation, Direct Channels & Socials */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-[#F7F8FA] border border-[#E6E8EE]">
              <p className="text-xs font-semibold text-[#5A3EC8] mb-1.5">
                Professional Collaboration
              </p>
              <h2 className="font-display text-xl font-bold text-[#12141D]">
                Open to Meaningful Software &amp; AI Projects
              </h2>
              <p className="mt-2 text-sm text-[#525866] leading-relaxed">
                Whether you are looking to collaborate on a software engineering initiative,
                integrate AI capabilities into an existing workflow, or inquire about platforms
                developed through Fradynex Solutions LTD, I would be glad to connect.
              </p>
            </div>

            {editingLinks ? (
              <form
                onSubmit={handleSaveMeta}
                className="bg-white rounded-xl border border-[#5A3EC8] p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-bold text-[#12141D]">
                    Update Contact &amp; Social Links
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setMetaDraft(profileMeta);
                      setEditingLinks(false);
                    }}
                    className="text-[#525866] hover:text-[#12141D]"
                    aria-label="Cancel editing contact info"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#12141D] mb-1">
                    WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    value={metaDraft.whatsappNumber}
                    onChange={(e) =>
                      setMetaDraft({ ...metaDraft, whatsappNumber: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#D7DAE2] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#12141D] mb-1">
                    Direct Email
                  </label>
                  <input
                    type="email"
                    value={metaDraft.email}
                    onChange={(e) => setMetaDraft({ ...metaDraft, email: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#D7DAE2] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#12141D] mb-1">
                    LinkedIn Profile URL
                  </label>
                  <input
                    type="url"
                    value={metaDraft.linkedinUrl}
                    onChange={(e) =>
                      setMetaDraft({ ...metaDraft, linkedinUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#D7DAE2] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#12141D] mb-1">
                    GitHub Profile URL
                  </label>
                  <input
                    type="url"
                    value={metaDraft.githubUrl}
                    onChange={(e) =>
                      setMetaDraft({ ...metaDraft, githubUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#D7DAE2] rounded-lg"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#5A3EC8] text-white text-xs font-semibold hover:bg-[#482FB0]"
                >
                  <Check className="w-3.5 h-3.5" />
                  Save Contact Info
                </button>
              </form>
            ) : (
              <div className="space-y-4 pt-2">
                <div className="pb-4 border-b border-[#E6E8EE] flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="w-10 h-10 rounded-lg bg-[#F4F1FD] text-[#5A3EC8] flex items-center justify-center shrink-0 mt-0.5">
                      <WhatsAppIcon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#525866]">WhatsApp</p>
                      <a
                        href={whatsappDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1 font-display text-base sm:text-lg font-semibold text-[#12141D] hover:text-[#5A3EC8] transition-colors tabular-nums"
                      >
                        {profileMeta.whatsappNumber}
                        <ArrowUpRight className="w-4 h-4 text-[#5A3EC8]" />
                      </a>
                      <p className="text-xs text-[#525866] mt-0.5">Message directly on WhatsApp</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMetaDraft(profileMeta);
                      setEditingLinks(true);
                    }}
                    className="p-2 rounded-lg text-[#525866] hover:text-[#5A3EC8] hover:bg-[#F7F8FA] transition-colors shrink-0"
                    aria-label="Edit contact and social links"
                    title="Edit contact links"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                </div>

                <div className="pb-4 border-b border-[#E6E8EE] flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-lg bg-[#F4F1FD] text-[#5A3EC8] flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#525866]">Direct Email</p>
                    <a
                      href={`mailto:${profileMeta.email}`}
                      className="mt-0.5 inline-block font-display text-base sm:text-lg font-semibold text-[#12141D] hover:text-[#5A3EC8] transition-colors break-all"
                    >
                      {profileMeta.email}
                    </a>
                  </div>
                </div>

                <div className="pb-4 border-b border-[#E6E8EE] flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-lg bg-[#F4F1FD] text-[#5A3EC8] flex items-center justify-center shrink-0 mt-0.5">
                    <Globe className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#525866]">
                      Technology Company
                    </p>
                    <a
                      href="https://fradynex.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1 font-display text-base sm:text-lg font-semibold text-[#12141D] hover:text-[#5A3EC8] transition-colors"
                    >
                      Fradynex Solutions LTD
                      <ArrowUpRight className="w-4 h-4 text-[#5A3EC8]" />
                    </a>
                    <p className="text-xs text-[#525866] mt-0.5">https://fradynex.com</p>
                  </div>
                </div>

                <div className="pt-1">
                  <p className="text-xs font-medium text-[#525866] mb-3">
                    Social &amp; Direct Links
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#5A3EC8] hover:bg-[#482FB0] text-white transition-colors"
                      aria-label="Contact Faith Njoki on WhatsApp"
                      title="WhatsApp"
                    >
                      <WhatsAppIcon className="w-5 h-5" />
                    </a>
                    <a
                      href={profileMeta.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#5A3EC8] hover:bg-[#482FB0] text-white transition-colors"
                      aria-label="LinkedIn"
                      title="LinkedIn"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href={profileMeta.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#5A3EC8] hover:bg-[#482FB0] text-white transition-colors"
                      aria-label="GitHub"
                      title="GitHub"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    <a
                      href={`mailto:${profileMeta.email}`}
                      className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#F7F8FA] border border-[#E6E8EE] hover:border-[#5A3EC8] text-[#12141D] hover:text-[#5A3EC8] transition-colors"
                      aria-label="Email Faith Njoki"
                      title="Email"
                    >
                      <Mail className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Clean Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F7F8FA] rounded-2xl border border-[#E6E8EE] p-6 sm:p-8">
              {submitted ? (
                <div className="py-6 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#EEFBF3] text-[#15803D] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#12141D]">
                    Message Draft Ready
                  </h3>
                  <p className="text-sm text-[#525866] leading-relaxed">
                    Thank you,{' '}
                    <span className="font-semibold text-[#12141D]">{formState.name}</span>. Send
                    your message directly on WhatsApp ({profileMeta.whatsappNumber}) or open it in
                    your email client addressed to {profileMeta.email}.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={whatsappMessageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#5A3EC8] hover:bg-[#482FB0] text-white text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-[#E6E8EE] hover:border-[#5A3EC8] text-[#12141D] hover:text-[#5A3EC8] text-sm font-semibold transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="px-4 py-2.5 rounded-lg bg-white border border-[#E6E8EE] text-sm font-medium text-[#525866] hover:text-[#12141D]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <h2 className="font-display text-xl font-bold text-[#12141D]">
                    Send a Direct Message
                  </h2>
                  <p className="text-sm text-[#525866] mb-2">
                    Share details about your software project, AI integration idea, or
                    collaboration inquiry below.
                  </p>

                  {formError && (
                    <div
                      role="alert"
                      className="p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs font-medium text-[#991B1B]"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#12141D] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        placeholder="Full name"
                        className="w-full px-4 py-3 text-sm bg-white border border-[#E6E8EE] rounded-lg focus:border-[#5A3EC8] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#12141D] mb-1.5"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        placeholder="name@organization.com"
                        className="w-full px-4 py-3 text-sm bg-white border border-[#E6E8EE] rounded-lg focus:border-[#5A3EC8] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-[#12141D] mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formState.subject}
                      onChange={(e) =>
                        setFormState({ ...formState, subject: e.target.value })
                      }
                      placeholder="Software project, AI collaboration, or platform inquiry"
                      className="w-full px-4 py-3 text-sm bg-white border border-[#E6E8EE] rounded-lg focus:border-[#5A3EC8] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#12141D] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      placeholder="Tell me about your project or inquiry..."
                      className="w-full px-4 py-3 text-sm bg-white border border-[#E6E8EE] rounded-lg focus:border-[#5A3EC8] focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#5A3EC8] hover:bg-[#482FB0] text-white text-sm font-semibold transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
