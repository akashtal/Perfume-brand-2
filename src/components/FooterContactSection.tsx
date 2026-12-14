import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
} from 'lucide-react';
import { BRAND_COPY, INQUIRY_TOPICS } from '../data/catalog';
import { useAppStore } from '../store/useAppStore';

interface MistParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
}

interface InquirySubmission {
  ticketId: string;
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

export function FooterContactSection() {
  const footerRef = useRef<HTMLElement | null>(null);
  const mistCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const orbRef = useRef<HTMLButtonElement | null>(null);

  const [copied, setCopied] = useState(false);

  // Functional contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<InquirySubmission | null>(null);

  const setPhase = useAppStore((s) => s.setPhase);
  const setIntroSprayProgress = useAppStore((s) => s.setIntroSprayProgress);

  // Interactive cursor mist canvas + magnetic gold/oxblood orb spring
  useEffect(() => {
    const footer = footerRef.current;
    const canvas = mistCanvasRef.current;
    if (!footer || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles: MistParticle[] = [];
    let orbTargetX = 0;
    let orbTargetY = 0;
    let orbCurrentX = 0;
    let orbCurrentY = 0;
    let rafId = 0;

    const resize = () => {
      const rect = footer.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e: PointerEvent) => {
      const rect = footer.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;

      if (
        localX >= 0 &&
        localX <= rect.width &&
        localY >= 0 &&
        localY <= rect.height
      ) {
        if (particles.length > 65) particles.shift();
        particles.push({
          x: localX + (Math.random() - 0.5) * 14,
          y: localY + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 0.7,
          vy: -0.3 - Math.random() * 0.6,
          radius: 18 + Math.random() * 32,
          alpha: 0.11 + Math.random() * 0.08,
          life: 0,
          maxLife: 44 + Math.random() * 34,
        });
      }

      const orb = orbRef.current;
      if (orb) {
        const orbRect = orb.getBoundingClientRect();
        const cx = orbRect.left + orbRect.width * 0.5;
        const cy = orbRect.top + orbRect.height * 0.5;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist < 150) {
          const strength = (1 - dist / 150) * 0.35;
          orbTargetX = dx * strength;
          orbTargetY = dy * strength;
        } else {
          orbTargetX = 0;
          orbTargetY = 0;
        }
      }
    };

    const onPointerLeave = () => {
      orbTargetX = 0;
      orbTargetY = 0;
    };

    footer.addEventListener('pointermove', onPointerMove, { passive: true });
    footer.addEventListener('pointerleave', onPointerLeave);

    const render = () => {
      const rect = footer.getBoundingClientRect();
      const onScreen = rect.top < window.innerHeight + 100 && rect.bottom > -100;

      if (onScreen) {
        ctx.clearRect(0, 0, rect.width, rect.height);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.life += 1;
          p.x += p.vx;
          p.y += p.vy;
          p.radius += 0.4;
          const progress = p.life / p.maxLife;
          const currentAlpha = p.alpha * (1 - progress);
          if (progress >= 1 || currentAlpha <= 0.002) {
            particles.splice(i, 1);
            continue;
          }
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
          grad.addColorStop(0, `rgba(244, 239, 230, ${currentAlpha})`);
          grad.addColorStop(0.5, `rgba(194, 155, 82, ${currentAlpha * 0.5})`);
          grad.addColorStop(1, 'rgba(244, 239, 230, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        orbCurrentX += (orbTargetX - orbCurrentX) * 0.14;
        orbCurrentY += (orbTargetY - orbCurrentY) * 0.14;
        if (orbRef.current) {
          orbRef.current.style.transform = `translate3d(${orbCurrentX.toFixed(2)}px, ${orbCurrentY.toFixed(2)}px, 0)`;
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      footer.removeEventListener('pointermove', onPointerMove);
      footer.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(BRAND_COPY.email);
      }
    } catch {
      const area = document.createElement('textarea');
      area.value = BRAND_COPY.email;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleReplayMistIntro = () => {
    window.scrollTo({ top: 0 });
    setIntroSprayProgress(0);
    setPhase('intro');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit Indian phone number.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note (at least 10 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const ticketId = `DJ-INQ-${Math.floor(10000 + Math.random() * 90000)}`;
    setSubmitted({
      ticketId,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      topic,
      message: message.trim(),
    });
  };

  const handleResetForm = () => {
    setSubmitted(null);
    setName('');
    setEmail('');
    setPhone('');
    setTopic(INQUIRY_TOPICS[0]);
    setMessage('');
    setErrors({});
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative z-40 bg-[#181412] text-[#F4EFE6] overflow-hidden border-t border-[#C29B52]/30"
    >
      {/* Subtle interactive cursor mist layer */}
      <canvas
        ref={mistCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 pt-20 pb-14 md:pt-28 md:pb-16">
        {/* Top Heading Strip */}
        <div className="pb-12 mb-12 border-b border-[#F4EFE6]/12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#C29B52] mb-4">
              {BRAND_COPY.footer.eyebrow}
            </p>
            <h2 className="font-editorial text-[clamp(2.8rem,6.2vw,5.6rem)] leading-[0.92] font-light tracking-tight">
              {BRAND_COPY.footer.headlinePrefix}{' '}
              <span className="italic text-[#DFC285]">
                {BRAND_COPY.footer.headlineItalic}
              </span>
            </h2>
          </div>

          {/* Magnetic Oxblood & Gold Copy-Email Orb */}
          <button
            ref={orbRef}
            type="button"
            onClick={handleCopyEmail}
            className="group relative w-36 h-36 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-[#5A1620] via-[#411018] to-[#1E0A0E] border border-[#C29B52]/65 hover:border-[#DFC285] shadow-2xl flex flex-col items-center justify-center text-center transition-colors cursor-pointer shrink-0 will-change-transform"
          >
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#DFC285] mb-1">
              {copied ? 'Copied' : 'Direct Mail'}
            </span>
            <span className="font-editorial text-xl md:text-2xl italic text-[#F4EFE6]">
              {copied
                ? BRAND_COPY.footer.copiedLabel
                : BRAND_COPY.footer.orbLabel}
            </span>
            <span className="mt-2 w-7 h-px bg-[#C29B52]/70 group-hover:w-12 transition-all duration-300" />
          </button>
        </div>

        {/* Main 2-Column Editorial Footer Grid: Authentic Guwahati Flagship Details + Functional Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Lachit Nagar Flagship & Direct Concierge */}
          <div className="lg:col-span-5 space-y-9">
            <div>
              <p className="font-editorial text-3xl text-[#F4EFE6] tracking-wide">
                {BRAND_COPY.name}
              </p>
              <p className="mt-2 text-sm text-[#F4EFE6]/70 leading-relaxed max-w-md">
                Botanical extraits de parfum macerated in small lots and poured by hand at our Lachit Nagar studio in Guwahati, Assam.
              </p>
            </div>

            <div className="space-y-6 text-sm">
              {/* Physical Address */}
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="w-4 h-4 text-[#C29B52] mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs tracking-[0.16em] uppercase text-[#DFC285] mb-1">
                    Flagship Boutique · Guwahati
                  </p>
                  <p className="text-[#F4EFE6]/90">{BRAND_COPY.addressLine1}</p>
                  <p className="text-[#F4EFE6]/80">{BRAND_COPY.addressLine2}</p>
                  <p className="text-[#F4EFE6]/80">{BRAND_COPY.addressLine3}</p>
                </div>
              </div>

              {/* Phone Numbers */}
              <div className="flex items-start gap-3.5">
                <Phone
                  className="w-4 h-4 text-[#C29B52] mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs tracking-[0.16em] uppercase text-[#DFC285] mb-1">
                    Telephone &amp; Concierge Desk
                  </p>
                  <p className="text-[#F4EFE6]/90 tabular-nums">
                    <a
                      href="tel:+913612468190"
                      className="hover:text-[#DFC285] transition-colors"
                    >
                      {BRAND_COPY.phoneLandline}
                    </a>{' '}
                    <span className="text-[#F4EFE6]/45">(Boutique)</span>
                  </p>
                  <p className="text-[#F4EFE6]/85 tabular-nums mt-0.5">
                    <a
                      href="tel:+919864072415"
                      className="hover:text-[#DFC285] transition-colors"
                    >
                      {BRAND_COPY.phoneMobile}
                    </a>{' '}
                    <span className="text-[#F4EFE6]/45">(WhatsApp &amp; Orders)</span>
                  </p>
                  <p className="mt-1 text-xs text-[#F4EFE6]/60">
                    {BRAND_COPY.conciergeLead}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3.5">
                <Mail
                  className="w-4 h-4 text-[#C29B52] mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs tracking-[0.16em] uppercase text-[#DFC285] mb-1">
                    Electronic Mail
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 text-[#F4EFE6] hover:text-[#DFC285] border-b border-[#F4EFE6]/25 hover:border-[#C29B52] pb-0.5 transition-colors cursor-pointer"
                    >
                      <span>{BRAND_COPY.email}</span>
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-[#DFC285]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                      )}
                    </button>
                    {copied && (
                      <span role="status" className="text-xs text-[#DFC285]">
                        Copied
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[#F4EFE6]/60">
                    Order Support: {BRAND_COPY.supportEmail}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3.5">
                <Clock
                  className="w-4 h-4 text-[#C29B52] mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs tracking-[0.16em] uppercase text-[#DFC285] mb-1">
                    Boutique Hours
                  </p>
                  <p className="text-[#F4EFE6]/80">{BRAND_COPY.hours}</p>
                </div>
              </div>
            </div>

            <p className="pt-4 border-t border-[#F4EFE6]/12 text-xs text-[#F4EFE6]/60 leading-relaxed">
              {BRAND_COPY.footer.subnote}
            </p>
          </div>

          {/* Right Column: Functional Contact & Consultation Inquiry Form */}
          <div className="lg:col-span-7 bg-[#211B18] border border-[#F4EFE6]/12 p-6 sm:p-8 md:p-10">
            {submitted ? (
              <div className="py-6 space-y-6">
                <div className="w-12 h-12 rounded-full bg-[#5A1620] border border-[#C29B52]/50 text-[#F4EFE6] flex items-center justify-center">
                  <Check className="w-6 h-6" aria-hidden="true" />
                </div>

                <div>
                  <p className="text-xs tracking-[0.2em] uppercase text-[#DFC285] mb-1.5">
                    Inquiry Received · {submitted.ticketId}
                  </p>
                  <h3 className="font-editorial text-3xl md:text-4xl text-[#F4EFE6]">
                    Thank you, {submitted.name}.
                  </h3>
                  <p className="mt-2 text-sm text-[#F4EFE6]/70 leading-relaxed">
                    Meera Goswami and our Lachit Nagar concierge desk have received your note and typically respond within 4 business hours (IST).
                  </p>
                </div>

                <div className="p-5 bg-[#181412] border border-[#F4EFE6]/10 space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#F4EFE6]/55">Topic</span>
                    <span className="text-[#F4EFE6] text-right">
                      {submitted.topic}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#F4EFE6]/55">Email</span>
                    <span className="text-[#F4EFE6] text-right">
                      {submitted.email}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#F4EFE6]/55">Phone</span>
                    <span className="text-[#F4EFE6] text-right tabular-nums">
                      {submitted.phone}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[#F4EFE6]/10">
                    <span className="block text-xs uppercase tracking-[0.14em] text-[#F4EFE6]/50 mb-1">
                      Your Note
                    </span>
                    <p className="text-[#F4EFE6]/85 leading-relaxed">
                      {submitted.message}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleResetForm}
                  className="px-6 py-3 text-xs font-medium tracking-[0.15em] uppercase border border-[#C29B52]/60 text-[#DFC285] hover:bg-[#C29B52] hover:text-[#181412] transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} noValidate className="space-y-5">
                <div className="mb-2">
                  <p className="text-xs tracking-[0.18em] uppercase text-[#C29B52] mb-1.5">
                    Write to Our Concierge
                  </p>
                  <h3 className="font-editorial text-3xl text-[#F4EFE6] font-light">
                    Private Consultation &amp; Inquiries
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="dj-contact-name"
                      className="block text-xs tracking-[0.12em] uppercase text-[#F4EFE6]/75 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="dj-contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rohan Kalita"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#181412] text-[#F4EFE6] placeholder:text-[#F4EFE6]/35 border border-[#F4EFE6]/20 focus:border-[#C29B52] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-[#E87A7A]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="dj-contact-phone"
                      className="block text-xs tracking-[0.12em] uppercase text-[#F4EFE6]/75 mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="dj-contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98640 12345"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#181412] text-[#F4EFE6] placeholder:text-[#F4EFE6]/35 border border-[#F4EFE6]/20 focus:border-[#C29B52] focus:outline-none tabular-nums"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#E87A7A]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="dj-contact-email"
                      className="block text-xs tracking-[0.12em] uppercase text-[#F4EFE6]/75 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="dj-contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rohan.kalita@gmail.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#181412] text-[#F4EFE6] placeholder:text-[#F4EFE6]/35 border border-[#F4EFE6]/20 focus:border-[#C29B52] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#E87A7A]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="dj-contact-topic"
                      className="block text-xs tracking-[0.12em] uppercase text-[#F4EFE6]/75 mb-1.5"
                    >
                      Inquiry Topic
                    </label>
                    <select
                      id="dj-contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#181412] text-[#F4EFE6] border border-[#F4EFE6]/20 focus:border-[#C29B52] focus:outline-none cursor-pointer"
                    >
                      {INQUIRY_TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="dj-contact-message"
                    className="block text-xs tracking-[0.12em] uppercase text-[#F4EFE6]/75 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="dj-contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us the notes you love, a date for visiting our Lachit Nagar boutique, or gifting quantities..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#181412] text-[#F4EFE6] placeholder:text-[#F4EFE6]/35 border border-[#F4EFE6]/20 focus:border-[#C29B52] focus:outline-none resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[#E87A7A]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#F4EFE6]/55">
                    Replies sent from {BRAND_COPY.email} · Mon–Sat IST
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs font-medium tracking-[0.15em] uppercase bg-[#C42B2B] text-[#F4EFE6] hover:bg-[#5A1620] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Send Inquiry</span>
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Quiet Colophon Row */}
        <div className="mt-16 pt-8 border-t border-[#F4EFE6]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F4EFE6]/55">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[#F4EFE6]/90 font-medium tracking-wider">
              {BRAND_COPY.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>Lachit Nagar, Guwahati, Assam 781007</span>
            <span aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()} DU JARDIN Parfumerie</span>
          </div>

          <button
            type="button"
            onClick={handleReplayMistIntro}
            className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#DFC285] hover:text-[#F4EFE6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Replay Mist Intro</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
