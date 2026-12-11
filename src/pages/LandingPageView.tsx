import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, MessageCircle, Phone, ShieldCheck, Clock, CheckCircle } from 'lucide-react';
import type { LandingPage } from '../data/types';
import { Breadcrumb } from '../components/Breadcrumb';
import { MarkdownContent } from '../components/MarkdownContent';
import { alternatesFor } from '../seo/hreflang';

const LANG_NAME: Record<string, string> = { en: 'English', fr: 'Français', de: 'Deutsch' };

interface LandingPageViewProps {
  page: LandingPage;
  onOpenEnquiry: (context?: string) => void;
}

const UI = {
  en: {
    waCab: 'Get Fare on WhatsApp', waTour: 'Plan on WhatsApp', call: 'Call +91 8126716179',
    quoteCab: 'Request a Quote', quoteTour: 'Get a Custom Itinerary',
    trust1: 'Verified commercial drivers', trust2: 'AC sedan, Innova Crysta or Tempo Traveller', trust3: '24/7 phone & WhatsApp support',
    faq: 'Frequently Asked Questions', glance: 'At a glance',
    sideCab: 'Book this cab in 2 minutes', sideTour: 'Get your itinerary and quote',
    steps: ['Send your date, pickup and number of travellers', 'Get a clear fare or quote', 'Confirm and get driver details before the trip'],
    sendEnquiry: 'Send an Enquiry', related: 'Related tours & routes',
    endCab: 'Ready to book your private cab?', endTour: 'Ready to plan your private tour?',
    endText: "Tell us your dates, pickup point and group size. We reply with a clear price that says exactly what is included, the car type and your driver's details.",
    note: ''
  },
  fr: {
    waCab: 'Tarif sur WhatsApp', waTour: 'Organiser sur WhatsApp', call: 'Appeler le +91 8126716179',
    quoteCab: 'Demander un devis', quoteTour: 'Recevoir un itinéraire sur mesure',
    trust1: 'Chauffeurs professionnels vérifiés', trust2: 'Berline climatisée, Innova Crysta ou minibus', trust3: 'Assistance téléphone et WhatsApp 24 h/24',
    faq: 'Questions fréquentes', glance: 'En bref',
    sideCab: 'Réservez en 2 minutes', sideTour: 'Recevez votre itinéraire et votre devis',
    steps: ['Envoyez vos dates, votre lieu de départ et le nombre de voyageurs', 'Recevez un devis clair et détaillé', 'Confirmez et recevez les coordonnées de votre chauffeur avant le départ'],
    sendEnquiry: 'Envoyer une demande', related: 'Circuits et pages liés',
    endCab: 'Prêt à réserver votre voiture avec chauffeur ?', endTour: 'Prêt à préparer votre circuit privé ?',
    endText: 'Indiquez-nous vos dates, votre lieu de départ et le nombre de voyageurs. Nous répondons avec un prix clair qui précise ce qui est inclus, le type de véhicule et les coordonnées de votre chauffeur.',
    note: 'Notre équipe vous répond en anglais, par WhatsApp, e-mail ou téléphone.'
  },
  de: {
    waCab: 'Preis per WhatsApp', waTour: 'Per WhatsApp planen', call: 'Anrufen: +91 8126716179',
    quoteCab: 'Angebot anfragen', quoteTour: 'Individuellen Reiseplan erhalten',
    trust1: 'Geprüfte Berufsfahrer', trust2: 'Klimatisierte Limousine, Innova Crysta oder Kleinbus', trust3: 'Telefon- und WhatsApp-Support rund um die Uhr',
    faq: 'Häufige Fragen', glance: 'Auf einen Blick',
    sideCab: 'In 2 Minuten anfragen', sideTour: 'Reiseplan und Angebot erhalten',
    steps: ['Reisedaten, Abholort und Personenzahl senden', 'Klares Angebot mit allen Leistungen erhalten', 'Bestätigen und vor der Reise die Fahrerdaten erhalten'],
    sendEnquiry: 'Anfrage senden', related: 'Passende Reisen & Seiten',
    endCab: 'Bereit, Ihr Auto mit Fahrer zu buchen?', endTour: 'Bereit, Ihre private Rundreise zu planen?',
    endText: 'Nennen Sie uns Reisedaten, Abholort und Gruppengröße. Sie erhalten einen klaren Preis mit allen enthaltenen Leistungen, dem Fahrzeugtyp und den Daten Ihres Fahrers.',
    note: 'Unser Team antwortet Ihnen auf Englisch, per WhatsApp, E-Mail oder Telefon.'
  }
} as const;

const waLink = (text: string) => `https://wa.me/918126716179?text=${encodeURIComponent(text)}`;

/** Template for keyword landing pages (cab routes, car-with-driver, tour landing pages). */
export const LandingPageView: React.FC<LandingPageViewProps> = ({ page, onOpenEnquiry }) => {
  // <title>, meta tags and JSON-LD are handled centrally by <RouteSEO /> (src/seo/routeMeta.ts).
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page.slug]);

  const t = UI[page.lang ?? 'en'];
  // Visible links to this page in the other languages (same groups as the hreflang tags)
  const languageLinks = alternatesFor(`/${page.slug}`).filter(a => a.hreflang !== 'x-default');

  const crumbs = [
    ...(page.parent ? [{ label: page.parent.name, href: page.parent.path }] : []),
    { label: page.h1 }
  ];

  const ctaButtons = (dark: boolean) => (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={waLink(page.whatsappText)}
        target="_blank"
        rel="noopener noreferrer"
        className="px-5 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm rounded-md inline-flex items-center gap-2"
      >
        <MessageCircle className="w-4 h-4" />
        <span>{page.kind === 'cab' ? t.waCab : t.waTour}</span>
      </a>
      <a
        href="tel:+918126716179"
        className={
          dark
            ? 'px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-md border border-white/30 inline-flex items-center gap-2'
            : 'px-5 py-3 bg-white hover:bg-[#FAF7F2] text-[#262626] font-semibold text-sm rounded-md border border-[#E8E1DA] inline-flex items-center gap-2'
        }
      >
        <Phone className="w-4 h-4 text-[#C6A15B]" />
        <span>{t.call}</span>
      </a>
      <button
        type="button"
        onClick={() => onOpenEnquiry(page.enquiryContext)}
        className="px-5 py-3 bg-[#C6A15B] hover:bg-[#A3803C] text-[#262626] font-bold text-sm rounded-md cursor-pointer"
      >
        {page.kind === 'cab' ? t.quoteCab : t.quoteTour}
      </button>
    </div>
  );

  return (
    <div className="pb-12">
      {/* Hero */}
      <section className="relative bg-[#262626] text-white overflow-hidden">
        <img
          src={page.image}
          alt={page.imageAlt}
          width={1200}
          height={800}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4d0012]/80 to-transparent" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-4">
          {languageLinks.length > 1 && (
            <nav aria-label="Language" className="flex flex-wrap gap-2 text-xs">
              {languageLinks.map(a =>
                a.hreflang === (page.lang ?? 'en') ? (
                  <span key={a.hreflang} aria-current="page" className="px-2 py-0.5 rounded bg-white/20 font-semibold">
                    {LANG_NAME[a.hreflang]}
                  </span>
                ) : (
                  <Link key={a.hreflang} to={a.path} hrefLang={a.hreflang} lang={a.hreflang} className="px-2 py-0.5 rounded bg-black/30 hover:bg-black/50 underline">
                    {LANG_NAME[a.hreflang]}
                  </Link>
                )
              )}
            </nav>
          )}
          <span className="inline-block text-xs font-medium uppercase tracking-widest text-[#DFCA95] bg-black/40 px-3 py-1 rounded-full border border-[#DFCA95]/30">
            {page.kicker}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold leading-tight max-w-3xl">{page.h1}</h1>
          <p className="text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed">{page.intro}</p>
          <div className="pt-2">{ctaButtons(true)}</div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-xs text-white/85">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#DFCA95]" /> {t.trust1}
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-[#DFCA95]" /> {t.trust2}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#DFCA95]" /> {t.trust3}
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-4 space-y-10">
        <Breadcrumb items={crumbs} />

        {/* Quick facts */}
        <section aria-label={t.glance} className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {page.quickFacts.map(f => (
            <div key={f.label} className="bg-white border border-[#E8E1DA] rounded-lg p-4">
              <div className="text-[11px] uppercase tracking-wide text-[#6B7280]">{f.label}</div>
              <div className="font-serif text-base sm:text-lg font-semibold text-[#650018]">{f.value}</div>
            </div>
          ))}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Body */}
          <article className="lg:col-span-2 text-sm sm:text-base text-[#262626] leading-relaxed space-y-4">
            <MarkdownContent content={page.content} />

            {page.faqs.length > 0 && (
              <section className="pt-6 space-y-3">
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#650018]">{t.faq}</h2>
                {page.faqs.map(f => (
                  <div key={f.question} className="bg-white border border-[#E8E1DA] rounded-lg p-4 space-y-1.5">
                    <h3 className="font-semibold text-[#262626]">{f.question}</h3>
                    <p className="text-sm text-[#4B5563]">{f.answer}</p>
                  </div>
                ))}
              </section>
            )}
          </article>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-24 self-start">
            <div className="bg-[#650018] text-white rounded-xl p-5 space-y-3">
              <h2 className="font-serif text-lg font-bold">
                {page.kind === 'cab' ? t.sideCab : t.sideTour}
              </h2>
              <ul className="space-y-1.5 text-xs text-white/85">
                {t.steps.map(s => (
                  <li key={s} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#DFCA95] shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-2 pt-1">
                <a
                  href={waLink(page.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-md inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp 8126716179
                </a>
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(page.enquiryContext)}
                  className="px-4 py-2.5 bg-[#C6A15B] hover:bg-[#A3803C] text-[#262626] text-sm font-bold rounded-md cursor-pointer"
                >
                  {t.sendEnquiry}
                </button>
              </div>
            </div>

            {page.related.length > 0 && (
              <nav aria-label="Related pages" className="bg-white border border-[#E8E1DA] rounded-xl p-5 space-y-2">
                <h2 className="font-serif text-base font-bold text-[#650018]">{t.related}</h2>
                <ul className="space-y-1 text-sm">
                  {page.related.map(r => (
                    <li key={r.path}>
                      <Link to={r.path} className="flex items-center gap-1.5 py-1.5 text-[#262626] hover:text-[#650018]">
                        <ArrowRight className="w-3.5 h-3.5 text-[#C6A15B] shrink-0" />
                        <span>{r.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </aside>
        </div>

        {/* Closing CTA */}
        <section className="bg-[#650018] text-white rounded-xl p-6 sm:p-8 space-y-4">
          <h2 className="font-serif text-xl sm:text-2xl font-bold">
            {page.kind === 'cab' ? t.endCab : t.endTour}
          </h2>
          <p className="text-sm text-white/80 max-w-2xl">{t.endText}</p>
          {t.note && <p className="text-xs text-white/70 max-w-2xl">{t.note}</p>}
          {ctaButtons(true)}
        </section>
      </div>
    </div>
  );
};
