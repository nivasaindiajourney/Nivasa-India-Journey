import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { X, MessageCircle, CheckCircle, ShieldCheck } from 'lucide-react';
import { submitEnquiry } from '../lib/submitEnquiry';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPackage?: string;
}

type Lang = 'en' | 'fr' | 'de';

/** Values stay in English (they go to the owner's inbox); only the visible labels are translated. */
const TRAVELLER_OPTIONS = [
  { value: '1 Solo Traveller', en: '1 Solo Traveller', fr: '1 voyageur', de: '1 Person' },
  { value: '2 Travellers (Couple / Friends)', en: '2 Travellers (Couple / Friends)', fr: '2 voyageurs (couple / amis)', de: '2 Personen (Paar / Freunde)' },
  { value: '3-4 Travellers (Small Family)', en: '3-4 Travellers (Small Family)', fr: '3-4 voyageurs (famille)', de: '3-4 Personen (Familie)' },
  { value: '5-8 Travellers (Large Family/Group)', en: '5-8 Travellers (Large Group)', fr: '5-8 voyageurs (groupe)', de: '5-8 Personen (Gruppe)' },
  { value: '8+ Group', en: '8+ Group Tour', fr: 'Groupe de plus de 8', de: 'Gruppe ab 8 Personen' }
] as const;

const HOTEL_OPTIONS = [
  { value: '3-Star / Heritage Haveli', en: '3-Star / Heritage Haveli', fr: '3 étoiles / haveli de charme', de: '3 Sterne / Heritage-Haveli' },
  { value: '4-Star Luxury Heritage', en: '4-Star Luxury Heritage', fr: '4 étoiles / hôtel historique', de: '4 Sterne / Heritage-Hotel' },
  { value: '5-Star Royal Palace Experience', en: '5-Star Royal Palace Experience', fr: '5 étoiles / palais', de: '5 Sterne / Palasthotel' },
  { value: 'Transport & Guide Only (No Hotels)', en: 'Transport & Guide Only', fr: 'Voiture et guide seulement', de: 'Nur Auto und Guide' }
] as const;

const T = {
  en: {
    title: 'Request Your Custom Itinerary',
    subtitle: 'Free itinerary & quote by email within 24 hours',
    close: 'Close',
    tour: 'Tour Package / Destination',
    name: 'Your Full Name *',
    namePh: 'e.g. Emma Watson',
    email: 'Email Address *',
    emailPh: 'name@example.com',
    phone: 'Phone / WhatsApp',
    optional: '(optional)',
    phonePh: 'With country code, e.g. +44 7700 900123',
    date: 'Preferred Travel Date / Month',
    datePh: 'e.g. March 2027, or flexible',
    travellers: 'Number of Travellers',
    hotel: 'Hotel Category',
    notes: 'Special Preferences / Requests',
    notesPh: 'e.g. Taj Mahal sunrise, dietary needs, pickup from Delhi airport...',
    trust: 'No spam. Free itinerary & quote by email within 24 hours.',
    submit: 'Get Personalized Quote',
    sending: 'Sending Request...',
    whatsapp: 'WhatsApp Fast Quote',
    required: 'Please enter your full name and email address.',
    failed: 'Could not send your enquiry. Please try WhatsApp or email us.',
    doneTitle: 'Enquiry Received!',
    done: (name: string, dest: string, email: string, wa: boolean) =>
      `Thank you, ${name}. Our travel specialist will prepare a customised quote for ${dest} and email you at ${email}${wa ? ' (or WhatsApp you)' : ''} within 24 hours.`,
    urgent: 'Need help right now?',
    urgentText: 'WhatsApp or call our itinerary coordinator at',
    sendWa: 'Send on WhatsApp',
    ok: 'Done',
    replyNote: ''
  },
  fr: {
    title: 'Demandez votre itinéraire sur mesure',
    subtitle: 'Itinéraire et devis gratuits par e-mail sous 24 heures',
    close: 'Fermer',
    tour: 'Circuit / destination',
    name: 'Nom complet *',
    namePh: 'ex. Claire Martin',
    email: 'Adresse e-mail *',
    emailPh: 'nom@exemple.fr',
    phone: 'Téléphone / WhatsApp',
    optional: '(facultatif)',
    phonePh: 'Avec l’indicatif, ex. +33 6 12 34 56 78',
    date: 'Dates ou mois du voyage',
    datePh: 'ex. mars 2027, ou flexible',
    travellers: 'Nombre de voyageurs',
    hotel: 'Catégorie d’hôtel',
    notes: 'Souhaits particuliers',
    notesPh: 'ex. lever du soleil au Taj Mahal, régime alimentaire, accueil à l’aéroport de Delhi...',
    trust: 'Pas de spam. Itinéraire et devis gratuits par e-mail sous 24 heures.',
    submit: 'Recevoir mon devis',
    sending: 'Envoi en cours...',
    whatsapp: 'Devis rapide sur WhatsApp',
    required: 'Merci d’indiquer votre nom complet et votre adresse e-mail.',
    failed: 'L’envoi a échoué. Merci d’essayer par WhatsApp ou par e-mail.',
    doneTitle: 'Demande bien reçue !',
    done: (name: string, dest: string, email: string, wa: boolean) =>
      `Merci, ${name}. Notre conseiller prépare un devis sur mesure pour ${dest} et vous écrit à ${email}${wa ? ' (ou sur WhatsApp)' : ''} sous 24 heures.`,
    urgent: 'Besoin d’aide tout de suite ?',
    urgentText: 'Écrivez ou appelez notre coordinateur sur WhatsApp au',
    sendWa: 'Envoyer sur WhatsApp',
    ok: 'Fermer',
    replyNote: 'Notre équipe vous répond en anglais.'
  },
  de: {
    title: 'Individuellen Reiseplan anfragen',
    subtitle: 'Kostenloser Reiseplan und Angebot per E-Mail innerhalb von 24 Stunden',
    close: 'Schließen',
    tour: 'Reise / Reiseziel',
    name: 'Vollständiger Name *',
    namePh: 'z. B. Anna Müller',
    email: 'E-Mail-Adresse *',
    emailPh: 'name@beispiel.de',
    phone: 'Telefon / WhatsApp',
    optional: '(optional)',
    phonePh: 'Mit Ländervorwahl, z. B. +49 151 23456789',
    date: 'Reisedatum / Reisemonat',
    datePh: 'z. B. März 2027 oder flexibel',
    travellers: 'Anzahl der Reisenden',
    hotel: 'Hotelkategorie',
    notes: 'Besondere Wünsche',
    notesPh: 'z. B. Taj Mahal bei Sonnenaufgang, Ernährung, Abholung am Flughafen Delhi...',
    trust: 'Kein Spam. Kostenloser Reiseplan und Angebot per E-Mail innerhalb von 24 Stunden.',
    submit: 'Angebot anfordern',
    sending: 'Wird gesendet...',
    whatsapp: 'Schnelles Angebot per WhatsApp',
    required: 'Bitte geben Sie Ihren Namen und Ihre E-Mail-Adresse ein.',
    failed: 'Senden fehlgeschlagen. Bitte versuchen Sie es per WhatsApp oder E-Mail.',
    doneTitle: 'Anfrage erhalten!',
    done: (name: string, dest: string, email: string, wa: boolean) =>
      `Vielen Dank, ${name}. Wir erstellen ein individuelles Angebot für ${dest} und schreiben Ihnen an ${email}${wa ? ' (oder per WhatsApp)' : ''} innerhalb von 24 Stunden.`,
    urgent: 'Sofort Hilfe nötig?',
    urgentText: 'Schreiben oder rufen Sie uns per WhatsApp an:',
    sendWa: 'Per WhatsApp senden',
    ok: 'Schließen',
    replyNote: 'Unser Team antwortet Ihnen auf Englisch.'
  }
} as const;

const langFromPath = (pathname: string): Lang =>
  pathname.startsWith('/fr/') || pathname === '/fr' ? 'fr' : pathname.startsWith('/de/') || pathname === '/de' ? 'de' : 'en';

export const EnquiryModal: React.FC<EnquiryModalProps> = ({ isOpen, onClose, initialPackage }) => {
  const lang = langFromPath(useLocation().pathname);
  const t = T[lang];

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState(initialPackage || 'Rajasthan Heritage Tour');
  const [travelDate, setTravelDate] = useState('');
  const [travellers, setTravellers] = useState<string>(TRAVELLER_OPTIONS[1].value);
  const [hotelCategory, setHotelCategory] = useState<string>(HOTEL_OPTIONS[0].value);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [honeypot, setHoneypot] = useState('');

  // Close on Escape while open.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (initialPackage) {
      setDestination(initialPackage);
    }
  }, [initialPackage]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim() || !email.trim()) {
      setErrorMsg(t.required);
      return;
    }

    setIsSubmitting(true);
    try {
      await submitEnquiry({
        source: 'enquiry-modal',
        fullName,
        phone,
        email,
        destination,
        travelDate,
        travellers,
        hotelCategory,
        // Tell the team which language page the visitor used
        message: lang === 'en' ? message : `[Visitor language: ${lang.toUpperCase()}] ${message}`,
        website: honeypot
      });
      setSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err?.message || t.failed);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getWhatsAppPrefillUrl = () => {
    const text = `Hello Nivasa India Journey! I would like to request an itinerary quote:
• Name: ${fullName || 'Guest'}
• Email: ${email || 'Not provided'}
• Package/Destination: ${destination}
• Approximate Date: ${travelDate || 'Flexible'}
• Travellers: ${travellers}
• Preferred Stay: ${hotelCategory}
• Notes: ${message || 'Please send customized itinerary & best quote.'}`;
    return `https://wa.me/918126716179?text=${encodeURIComponent(text)}`;
  };

  const inputCls =
    'w-full px-3 py-2 border border-[#E8E1DA] rounded-md focus:border-[#650018] focus:ring-1 focus:ring-[#650018]';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-modal-title"
        lang={lang}
        className="relative w-full max-w-lg bg-white rounded-xl shadow-2xl border border-[#E8E1DA] overflow-hidden max-h-[92vh] flex flex-col"
      >
        {/* Header */}
        <div className="bg-[#650018] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h2 id="enquiry-modal-title" className="font-serif text-lg font-bold">{t.title}</h2>
            <p className="text-xs text-[#DFCA95]">{t.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
            aria-label={t.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-6 overflow-y-auto">
          {submitted ? (
            <div role="status" className="text-center py-6 space-y-4">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#650018]">{t.doneTitle}</h3>
              <p className="text-sm text-[#262626] leading-relaxed">{t.done(fullName, destination, email, Boolean(phone))}</p>
              <div className="bg-[#FAF7F2] p-4 rounded-lg border border-[#E8E1DA] text-xs text-left space-y-2">
                <p>
                  <strong>{t.urgent}</strong>
                </p>
                <p>
                  {t.urgentText}{' '}
                  <a href="tel:+918126716179" className="font-bold text-[#650018] underline">
                    +91 8126716179
                  </a>
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={getWhatsAppPrefillUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-700 text-white text-xs font-semibold rounded-md shadow-sm hover:bg-emerald-800 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.sendWa}</span>
                </a>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="px-4 py-2.5 border border-[#E8E1DA] text-xs font-medium text-[#262626] rounded-md hover:bg-[#FAF7F2]"
                >
                  {t.ok}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* Honeypot field: hidden from people, bots fill it in */}
              <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
                <label>
                  Website
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                </label>
              </div>

              {errorMsg && (
                <div role="alert" className="p-2.5 bg-rose-50 border border-rose-200 text-rose-700 rounded text-xs">
                  {errorMsg}
                </div>
              )}

              {/* Package name indicator */}
              <div>
                <label htmlFor="enquiry-tour-package-destination" className="block font-medium text-[#262626] mb-1">{t.tour}</label>
                <input
                  id="enquiry-tour-package-destination"
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className={`${inputCls} bg-[#FAF7F2]/40`}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="enquiry-your-full-name" className="block font-medium text-[#262626] mb-1">{t.name}</label>
                  <input
                    id="enquiry-your-full-name"
                    autoComplete="name"
                    autoFocus
                    type="text"
                    placeholder={t.namePh}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={inputCls}
                    required
                    aria-required="true"
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-email-address" className="block font-medium text-[#262626] mb-1">{t.email}</label>
                  <input
                    id="enquiry-email-address"
                    autoComplete="email"
                    type="email"
                    placeholder={t.emailPh}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputCls}
                    required
                    aria-required="true"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="enquiry-phone-whatsapp" className="block font-medium text-[#262626] mb-1">
                    {t.phone} <span className="font-normal text-[#6B7280]">{t.optional}</span>
                  </label>
                  <input
                    id="enquiry-phone-whatsapp"
                    autoComplete="tel"
                    type="tel"
                    placeholder={t.phonePh}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-preferred-travel-date-month" className="block font-medium text-[#262626] mb-1">{t.date}</label>
                  <input
                    id="enquiry-preferred-travel-date-month"
                    type="text"
                    placeholder={t.datePh}
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="enquiry-number-of-travellers" className="block font-medium text-[#262626] mb-1">{t.travellers}</label>
                  <select
                    id="enquiry-number-of-travellers"
                    value={travellers}
                    onChange={(e) => setTravellers(e.target.value)}
                    className="w-full px-3 py-2 border border-[#E8E1DA] rounded-md focus:border-[#650018] bg-white"
                  >
                    {TRAVELLER_OPTIONS.map(o => (
                      <option key={o.value} value={o.value}>
                        {o[lang]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="enquiry-hotel-category" className="block font-medium text-[#262626] mb-1">{t.hotel}</label>
                  <select
                    id="enquiry-hotel-category"
                    value={hotelCategory}
                    onChange={(e) => setHotelCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-[#E8E1DA] rounded-md focus:border-[#650018] bg-white"
                  >
                    {HOTEL_OPTIONS.map(o => (
                      <option key={o.value} value={o.value}>
                        {o[lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="enquiry-special-preferences-requests" className="block font-medium text-[#262626] mb-1">{t.notes}</label>
                <textarea
                  id="enquiry-special-preferences-requests"
                  rows={3}
                  placeholder={t.notesPh}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={inputCls}
                />
              </div>

              <div className="p-3 bg-[#FAF7F2] rounded-md border border-[#E8E1DA] flex items-center justify-between gap-2 text-[11px] text-[#6B7280]">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#C6A15B] shrink-0" />
                  <span>
                    {t.trust}
                    {t.replyNote ? ` ${t.replyNote}` : ''}
                  </span>
                </div>
                <span className="whitespace-nowrap">WhatsApp: +91 8126716179</span>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 px-4 bg-[#650018] hover:bg-[#4d0012] text-white font-medium rounded-md shadow-sm transition-colors text-xs uppercase tracking-wider cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? t.sending : t.submit}
                </button>
                <a
                  href={getWhatsAppPrefillUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-medium rounded-md text-xs cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.whatsapp}</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
