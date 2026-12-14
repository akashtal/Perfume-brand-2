import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import boutiqueImage from '../assets/images/atelier_sunlit_salon_1797193847489.jpg';
import { BRAND_COPY, INQUIRY_TOPICS } from '../data/catalog';
import { FooterContactSection } from './FooterContactSection';

interface ContactPageProps {
  onScrollToForm: () => void;
}

const telHref = (n: string) => `tel:${n.replace(/[^\d+]/g, '')}`;
const fullAddress = `${BRAND_COPY.addressLine1}, ${BRAND_COPY.addressLine2}, ${BRAND_COPY.addressLine3}`;
const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;
const whatsappHref = `https://wa.me/${BRAND_COPY.phoneMobile.replace(/\D/g, '')}`;

const TOPIC_HELP: Record<string, string> = {
  'Fragrance Consultation': 'Not sure which perfume suits you? Tell us what you usually wear and we’ll recommend one.',
  'Lachit Nagar Boutique Visit': 'Book a time to try the full collection on skin at our Guwahati boutique.',
  'Wedding & Festive Gifting': 'Gift sets and bulk orders for weddings, Bihu, Diwali and corporate gifting.',
  'Order & Pan-India Delivery': 'Questions about an order you placed, delivery times or tracking.',
  'Stockists & Press': 'Retail partnerships, media enquiries and collaborations.',
};

export function ContactPage({ onScrollToForm }: ContactPageProps) {
  const cards = [
    {
      icon: MapPin,
      title: 'Visit the boutique',
      lines: [BRAND_COPY.addressLine1, BRAND_COPY.addressLine2, BRAND_COPY.addressLine3],
      action: { label: 'Get directions', href: mapsHref, external: true },
    },
    {
      icon: Phone,
      title: 'Call us',
      lines: [`Boutique: ${BRAND_COPY.phoneLandline}`, `Mobile: ${BRAND_COPY.phoneMobile}`, BRAND_COPY.conciergeLead],
      action: { label: 'Call the boutique', href: telHref(BRAND_COPY.phoneLandline) },
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      lines: [BRAND_COPY.phoneMobile, 'For orders, quick questions and delivery updates.'],
      action: { label: 'Chat on WhatsApp', href: whatsappHref, external: true },
    },
    {
      icon: Mail,
      title: 'Email',
      lines: [`General: ${BRAND_COPY.email}`, `Order support: ${BRAND_COPY.supportEmail}`],
      action: { label: 'Send an email', href: `mailto:${BRAND_COPY.email}` },
    },
  ];

  const [weekdays, sunday] = BRAND_COPY.hours.split(' · Sun · ');

  return (
    <div className="relative z-[35] bg-[#F4EFE6]">
      {/* Page header */}
      <section className="pt-28 md:pt-36 pb-16 md:pb-20 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5C524B] mb-4">Contact us</p>
            <h1 className="font-editorial text-[clamp(3rem,6.4vw,6rem)] leading-[0.92] font-light tracking-tight text-[#181412]">
              We’d love to <span className="italic text-[#5A1620]">hear from you.</span>
            </h1>
            <p className="mt-8 text-lg text-[#5C524B] leading-relaxed max-w-2xl">
              Questions about a perfume, an order, or a gift? Call, message or visit us — or fill in
              the enquiry form and our concierge team will get back to you.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onScrollToForm}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-medium tracking-[0.15em] uppercase bg-[#181412] text-[#F4EFE6] hover:bg-[#5A1620] transition-colors cursor-pointer"
              >
                Send us a message <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={telHref(BRAND_COPY.phoneLandline)}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-medium tracking-[0.15em] uppercase border border-[#181412]/25 text-[#181412] hover:border-[#5A1620] hover:text-[#5A1620] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" /> {BRAND_COPY.phoneLandline}
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src={boutiqueImage}
              alt="The sunlit DU JARDIN boutique with a stone display plinth and perfume bottles"
              className="w-full aspect-[4/5] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Contact methods */}
      <section aria-label="Ways to reach us" className="px-6 md:px-12 pb-20 md:pb-24">
        <ul className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#181412]/12 border border-[#181412]/12">
          {cards.map(({ icon: Icon, title, lines, action }) => (
            <li key={title} className="bg-[#FBF8F2] p-7 md:p-8 flex flex-col">
              <Icon className="w-5 h-5 text-[#5A1620]" aria-hidden="true" />
              <h2 className="mt-5 font-editorial text-3xl text-[#181412]">{title}</h2>
              <div className="mt-3 space-y-1 text-sm text-[#5C524B] leading-relaxed flex-1 break-words">
                {lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
              <a
                href={action.href}
                {...(action.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="mt-6 inline-flex items-center gap-1.5 self-start text-xs font-medium tracking-[0.14em] uppercase text-[#5A1620] border-b border-[#5A1620]/40 hover:border-[#5A1620] pb-0.5"
              >
                {action.label} <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Hours + topics */}
      <section className="py-20 md:py-24 px-6 md:px-12 border-t border-[#181412]/10 bg-[#EBE3D5]/50">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5C524B] mb-4">Opening hours</p>
            <h2 className="font-editorial text-[clamp(2.2rem,4vw,3.4rem)] leading-[0.96] font-light text-[#181412]">
              When to <span className="italic text-[#5A1620]">find us</span>
            </h2>
            <dl className="mt-8 border-t border-[#181412]/12 text-sm">
              <div className="flex justify-between gap-4 py-4 border-b border-[#181412]/12">
                <dt className="flex items-center gap-2 text-[#181412]">
                  <Clock className="w-4 h-4 text-[#C29B52]" aria-hidden="true" /> Monday – Saturday
                </dt>
                <dd className="text-[#5C524B] text-right">{weekdays.replace('Mon – Sat · ', '')}</dd>
              </div>
              <div className="flex justify-between gap-4 py-4 border-b border-[#181412]/12">
                <dt className="flex items-center gap-2 text-[#181412]">
                  <Clock className="w-4 h-4 text-[#C29B52]" aria-hidden="true" /> Sunday
                </dt>
                <dd className="text-[#5C524B] text-right">{sunday}</dd>
              </div>
            </dl>
            <p className="mt-6 text-sm text-[#5C524B] leading-relaxed">{BRAND_COPY.footer.subnote}</p>
          </div>

          <div className="lg:col-span-8">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5C524B] mb-4">How we can help</p>
            <h2 className="font-editorial text-[clamp(2.2rem,4vw,3.4rem)] leading-[0.96] font-light text-[#181412]">
              Choose a topic <span className="italic text-[#5A1620]">in the form below</span>
            </h2>
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 border-t border-[#181412]/12">
              {INQUIRY_TOPICS.map((t) => (
                <li key={t} className="py-5 border-b border-[#181412]/12">
                  <p className="font-editorial text-2xl text-[#181412]">{t}</p>
                  <p className="mt-1 text-sm text-[#5C524B] leading-relaxed">{TOPIC_HELP[t]}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Enquiry form + full contact details (shared footer) */}
      <FooterContactSection />
    </div>
  );
}
