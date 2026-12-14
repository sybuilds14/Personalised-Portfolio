import React, { useState } from 'react';
import { Copy, Check, ArrowUpRight, Send, FileText, Download, Phone, MapPin } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import { MagneticButton } from './MagneticButton';
import { Reveal } from './Reveal';

interface ContactProps {
  onOpenResume: () => void;
}

const TOPICS = ['2-Week Internship', 'Web / Project Collaboration', 'General Inquiry'];

export function Contact({ onOpenResume }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_DATA.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email address, and a brief note.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 border-t border-zinc-200/80 bg-white">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Direct Contact Left Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="text-xs font-mono text-zinc-500 mb-3">06. Contact</div>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#09090B] text-balance">
                Open for internship opportunities.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed max-w-md">
                Seeking a 2-week internship to gain hands-on industry exposure and apply C, Python,
                Java, MySQL, and web development skills in a real working environment.
              </p>

              {/* Direct Email Copy Box */}
              <div className="mt-8 p-5 rounded-2xl border border-zinc-200/90 bg-[#FAFAFB] space-y-4">
                <div>
                  <div className="text-xs font-mono text-zinc-500">Email</div>
                  <div className="mt-1.5 flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${RESUME_DATA.profile.email}`}
                      className="font-display text-sm sm:text-base font-medium text-[#09090B] hover:text-[#2563EB] transition-colors truncate"
                    >
                      {RESUME_DATA.profile.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#09090B] bg-white border border-zinc-200 hover:border-zinc-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#2563EB]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-zinc-500" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-200/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center gap-2 text-zinc-700">
                    <Phone className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                    <a
                      href={`tel:${RESUME_DATA.profile.phone}`}
                      className="font-mono tabular-nums hover:text-[#2563EB] transition-colors"
                    >
                      {RESUME_DATA.profile.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-700">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                    <span>{RESUME_DATA.profile.location}</span>
                  </div>
                </div>
              </div>

              {/* LinkedIn & Resume Downloads */}
              <div className="mt-8 pt-6 border-t border-zinc-200/80 space-y-3">
                {RESUME_DATA.profile.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-2 text-sm text-zinc-700 hover:text-[#2563EB] transition-colors group"
                  >
                    <span className="font-medium shrink-0">{social.label}</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 group-hover:text-[#2563EB] truncate ml-4">
                      <span className="truncate">{social.handle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </span>
                  </a>
                ))}

                <div className="pt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#09090B] bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <FileText className="w-3.5 h-3.5 text-zinc-600" />
                    <span>View Resume</span>
                  </button>

                  <a
                    href={RESUME_DATA.profile.resumePdfPath}
                    download="R_Sri_Yunesh_Resume.pdf"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#09090B] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Interactive Inquiry Form Right Column */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-zinc-200/90 bg-[#FAFAFB] p-6 sm:p-8 lg:p-10">
                {submitted ? (
                  <div className="py-12 text-center">
                    <div className="mx-auto w-11 h-11 rounded-full bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold text-[#09090B]">
                      Note prepared — thank you, {name.split(' ')[0]}.
                    </h3>
                    <p className="mt-2 text-sm text-zinc-600 max-w-md mx-auto">
                      To send directly via email client for{' '}
                      <span className="font-medium text-[#09090B]">{selectedTopic}</span>, click{' '}
                      <a
                        href={`mailto:${RESUME_DATA.profile.email}?subject=${encodeURIComponent(
                          `[${selectedTopic}] Message from ${name}`
                        )}&body=${encodeURIComponent(message)}`}
                        className="text-[#2563EB] underline underline-offset-2"
                      >
                        {RESUME_DATA.profile.email}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="mt-6 px-4 py-2 text-xs font-medium text-[#09090B] bg-white border border-zinc-200 hover:bg-zinc-50 rounded-lg transition-colors cursor-pointer"
                    >
                      Send Another Note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div>
                      <span className="block text-xs font-medium text-zinc-700 mb-2.5">
                        Inquiry Topic
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {TOPICS.map((topic) => (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => setSelectedTopic(topic)}
                            className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                              selectedTopic === topic
                                ? 'bg-[#09090B] text-white border-[#09090B]'
                                : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-300 hover:text-[#09090B]'
                            }`}
                          >
                            {topic}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-zinc-700 mb-1.5"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-200 rounded-xl text-[#09090B] placeholder:text-zinc-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 transition-all"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-zinc-700 mb-1.5"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-200 rounded-xl text-[#09090B] placeholder:text-zinc-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-zinc-700 mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share details on your internship opportunity or project..."
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-200 rounded-xl text-[#09090B] placeholder:text-zinc-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 transition-all resize-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs text-rose-600 font-medium">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <span className="text-xs text-zinc-500">
                        Based in Chennai, Tamil Nadu · Available for 2-week internships.
                      </span>

                      <MagneticButton
                        type="submit"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#09090B] hover:bg-[#2563EB] rounded-xl transition-colors duration-200 cursor-pointer whitespace-nowrap shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                      >
                        <span>Send Message</span>
                        <Send className="w-3.5 h-3.5" />
                      </MagneticButton>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
