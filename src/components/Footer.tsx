import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, ShieldCheck, Clock, CheckCircle } from 'lucide-react';
import { BUSINESS, SITE_EMAIL, SITE_NAME, formattedAddress, hasAddress } from '../seo/siteConfig';

/** "https://www.instagram.com/x/" -> "Instagram"; unknown sites show their hostname. */
const SOCIAL_NAMES: Record<string, string> = {
  'instagram.com': 'Instagram', 'facebook.com': 'Facebook', 'youtube.com': 'YouTube', 'linkedin.com': 'LinkedIn',
  'tripadvisor.com': 'Tripadvisor', 'tripadvisor.in': 'Tripadvisor', 'x.com': 'X', 'twitter.com': 'X', 'pinterest.com': 'Pinterest'
};
const socialLabel = (url: string): string => {
  const host = new URL(url).hostname.replace(/^www\./, '');
  return SOCIAL_NAMES[host] || host;
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#650018] text-white border-t-2 border-[#C6A15B] pt-14 pb-12 sm:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/15">
          {/* Column 1: Brand & Official Logo */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <img loading="lazy" decoding="async"
                src="/logo-footer.png"
                alt="Nivasa India Journey"
                width={600}
                height={385}
                className="h-16 w-auto object-contain rounded"
              />
            </Link>
            <p className="text-white/80 text-sm leading-relaxed max-w-sm">
              Nivasa India Journey is a dedicated India tour company specializing in private heritage tours, bespoke Rajasthan itineraries, Golden Triangle circuits, and sunrise excursions to the Taj Mahal.
            </p>
            <div className="pt-2 space-y-2 text-sm">
              <div className="flex items-center gap-2.5 text-white/90">
                <Phone className="w-4 h-4 text-[#DFCA95] shrink-0" />
                <span>Call & WhatsApp: </span>
                <a href="tel:+918126716179" className="font-semibold text-white hover:underline">
                  +91 8126716179
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-white/90">
                <Mail className="w-4 h-4 text-[#DFCA95] shrink-0" />
                <span>Email: </span>
                <a href={`mailto:${SITE_EMAIL}`} className="hover:underline">
                  {SITE_EMAIL}
                </a>
              </div>
              <div className="flex items-start gap-2.5 text-white/90">
                <MapPin className="w-4 h-4 text-[#DFCA95] shrink-0 mt-0.5" />
                <span>
                  {hasAddress() ? formattedAddress() : `Operating bases: ${BUSINESS.operatingBases}, India`}
                  {BUSINESS.googleMapsUrl && (
                    <>
                      {' · '}
                      <a href={BUSINESS.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="underline">
                        View on Google Maps
                      </a>
                    </>
                  )}
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Rajasthan Tours */}
          <div className="space-y-3">
            <h3 className="font-serif text-lg font-semibold text-[#DFCA95]">Rajasthan Tours</h3>
            <ul className="space-y-0.5 text-sm text-white/80">
              <li>
                <Link to="/tour-packages/royal-rajasthan-heritage-tour" className="inline-block py-1.5 hover:text-white transition-colors">
                  Royal Heritage & Palaces (8D/7N)
                </Link>
              </li>
              <li>
                <Link to="/tour-packages/jaisalmer-tour-packages" className="inline-block py-1.5 hover:text-white transition-colors">
                  Jaisalmer Desert & Dunes (4D/3N)
                </Link>
              </li>
              <li>
                <Link to="/tour-packages/jaipur-tour-packages" className="inline-block py-1.5 hover:text-white transition-colors">
                  Jaipur Pink City Weekend (3D/2N)
                </Link>
              </li>
              <li>
                <Link to="/tour-packages/ranthambore-tour-packages" className="inline-block py-1.5 hover:text-white transition-colors">
                  Ranthambore Tiger Safari (3D/2N)
                </Link>
              </li>
              <li>
                <Link to="/offers/rajasthan-tour-offers" className="text-[#DFCA95] hover:underline font-medium">
                  Rajasthan Tour Offers
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Golden Triangle & Agra */}
          <div className="space-y-3">
            <h3 className="font-serif text-lg font-semibold text-[#DFCA95]">Golden Triangle</h3>
            <ul className="space-y-0.5 text-sm text-white/80">
              <li>
                <Link to="/tour-packages/golden-triangle-tour" className="inline-block py-1.5 hover:text-white transition-colors">
                  Classic Circuit (5D/4N)
                </Link>
              </li>
              <li>
                <Link to="/tour-packages/golden-triangle-tour-with-udaipur" className="inline-block py-1.5 hover:text-white transition-colors">
                  With Udaipur Extension (7D/6N)
                </Link>
              </li>
              <li>
                <Link to="/tour-packages/golden-triangle-tour-with-varanasi" className="inline-block py-1.5 hover:text-white transition-colors">
                  With Varanasi Spiritual (8D/7N)
                </Link>
              </li>
              <li>
                <Link to="/tour-packages/same-day-agra-tour-from-delhi" className="inline-block py-1.5 hover:text-white transition-colors">
                  Same Day Taj Mahal from Delhi
                </Link>
              </li>
              <li>
                <Link to="/tour-packages/old-new-delhi-private-city-tour" className="inline-block py-1.5 hover:text-white transition-colors">
                  Old & New Delhi City Tour
                </Link>
              </li>
              <li>
                <Link to="/offers/golden-triangle-tour-offers" className="text-[#DFCA95] hover:underline font-medium">
                  Golden Triangle Offers
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Links & Policies */}
          <div className="space-y-3">
            <h3 className="font-serif text-lg font-semibold text-[#DFCA95]">Company & Legal</h3>
            <ul className="space-y-0.5 text-sm text-white/80">
              <li>
                <Link to="/about-us" className="inline-block py-1.5 hover:text-white transition-colors">
                  About Nivasa
                </Link>
              </li>
              <li>
                <Link to="/destinations" className="inline-block py-1.5 hover:text-white transition-colors">
                  Destination Guides
                </Link>
              </li>
              <li>
                <Link to="/travel-blog" className="inline-block py-1.5 hover:text-white transition-colors">
                  Travel Blog & Tips
                </Link>
              </li>
              <li>
                <Link to="/travel-faqs" className="inline-block py-1.5 hover:text-white transition-colors">
                  Travel FAQs
                </Link>
              </li>
              <li>
                <Link to="/cancellation-policy" className="inline-block py-1.5 hover:text-white transition-colors">
                  Cancellation Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="inline-block py-1.5 hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="inline-block py-1.5 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <a href="/sitemap.xml" className="hover:text-white transition-colors text-xs text-white/60">
                  XML Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Popular routes & regional tours (crawlable links to the keyword landing pages) */}
        <div className="py-8 border-b border-white/10 grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
          <div className="space-y-3">
            <h3 className="font-serif text-lg font-semibold text-[#DFCA95]">
              <Link to="/car-rental-with-driver" className="hover:underline">Cabs &amp; Car Hire with Driver</Link>
            </h3>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-white/80">
              {[
                ['Delhi to Agra Cab', '/delhi-to-agra-cab'],
                ['Delhi to Jaipur Cab', '/delhi-to-jaipur-cab'],
                ['Delhi to Vrindavan Cab', '/delhi-to-vrindavan-cab'],
                ['Delhi to Haridwar Taxi', '/delhi-to-haridwar-taxi'],
                ['Delhi to Dehradun Taxi', '/delhi-to-dehradun-taxi'],
                ['Delhi to Khatu Shyam Cab', '/delhi-to-khatu-shyam-cab'],
                ['Jaipur to Udaipur Taxi', '/jaipur-to-udaipur-taxi'],
                ['Jaipur Taxi Service', '/jaipur-taxi-service']
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="inline-block py-1 hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="font-serif text-lg font-semibold text-[#DFCA95]">
              <Link to="/north-india-tour-packages" className="hover:underline">North India Tour Packages</Link>
            </h3>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-white/80">
              {[
                ['Luxury India Tours', '/luxury-india-tours'],
                ['Golden Triangle with Ranthambore', '/tour-packages/golden-triangle-tour-with-ranthambore'],
                ['Varanasi Tour Packages', '/varanasi-tour-packages'],
                ['Udaipur Tour Packages', '/udaipur-tour-packages'],
                ['Mathura Vrindavan Tour Packages', '/mathura-vrindavan-tour-packages'],
                ['Rajasthan Tour from Mumbai & Pune', '/rajasthan-tour-package-from-mumbai']
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="inline-block py-1 hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
            <div className="text-white/70 text-xs space-y-2">
              <p className="font-semibold text-white/85">Popular travel guides</p>
              <ul className="flex flex-wrap gap-x-4">
                {[
                  ['How to Plan a Trip to India (2027)', '/travel-blog/how-to-plan-a-trip-to-india-2027'],
                  ['Golden Triangle Tour Guide 2027', '/travel-blog/golden-triangle-tour-2027-guide'],
                  ['Golden Triangle Tour Cost 2027', '/travel-blog/golden-triangle-tour-package-2027'],
                  ['First Time in India', '/travel-blog/first-time-in-india-2027']
                ].map(([label, to]) => (
                  <li key={to}>
                    <Link to={to} className="inline-block py-1 hover:text-white transition-colors">{label}</Link>
                  </li>
                ))}
              </ul>
              <p className="font-semibold text-white/85 pt-1">Auf Deutsch</p>
              <ul lang="de" className="flex flex-wrap gap-x-4">
                {[
                  ['Indien Rundreise', '/de/indien-rundreise'],
                  ['Rajasthan Rundreise', '/de/rajasthan-rundreise'],
                  ['Nordindien Rundreise', '/de/nordindien-rundreise'],
                  ['Goldenes Dreieck Indien', '/de/goldenes-dreieck-indien'],
                  ['Indien Privatreise mit Chauffeur', '/de/indien-privatreise-mit-fahrer']
                ].map(([label, to]) => (
                  <li key={to}>
                    <Link to={to} hrefLang="de" className="inline-block py-1 hover:text-white underline">{label}</Link>
                  </li>
                ))}
              </ul>
              <p className="font-semibold text-white/85 pt-1">En français</p>
              <ul lang="fr" className="flex flex-wrap gap-x-4">
                {[
                  ['Circuit en Inde', '/fr/circuit-inde'],
                  ['Circuit au Rajasthan', '/fr/circuit-rajasthan'],
                  ['Circuit Inde du Nord', '/fr/circuit-inde-du-nord'],
                  ['Triangle d’or en Inde', '/fr/triangle-d-or-inde'],
                  ['Voyage en Inde avec chauffeur', '/fr/voyage-inde-avec-chauffeur']
                ].map(([label, to]) => (
                  <li key={to}>
                    <Link to={to} hrefLang="fr" className="inline-block py-1 hover:text-white underline">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Trust Badges Bar */}
        <div className="py-6 border-b border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-center gap-4 text-xs text-white/85">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#DFCA95] shrink-0" />
            <span>Verified Commercial AC Chauffeur Fleet</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-[#DFCA95] shrink-0" />
            <span>Government-Licensed Monument Guides</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#DFCA95] shrink-0" />
            <span>24/7 Dedicated Support at 8126716179</span>
          </div>
          {/* Tourist Friendly 2026 award badge */}
          <div className="flex justify-start lg:justify-end">
            <a href="https://tourist.com/p/89513?s=website" target="_blank" rel="noopener">
              <img
                loading="lazy"
                decoding="async"
                src="https://partners.tourist.com/badge/89513.svg?variant=award&theme=light&msg=discount&lang=en&v=2"
                width={132}
                height={156}
                alt="Tourist Friendly – up to 20% off with Tourist Card"
                style={{ border: 0, width: 132, maxWidth: '100%', height: 'auto' }}
              />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-white/60 gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <p>
              © {new Date().getFullYear()} {BUSINESS.legalName || SITE_NAME}. All rights reserved.
            </p>
            {(BUSINESS.credentials.gstin ||
              BUSINESS.credentials.ministryOfTourismApproval ||
              BUSINESS.credentials.memberships.length > 0) && (
              <p>
                {[
                  BUSINESS.credentials.gstin && `GSTIN: ${BUSINESS.credentials.gstin}`,
                  BUSINESS.credentials.ministryOfTourismApproval &&
                    `Ministry of Tourism approval: ${BUSINESS.credentials.ministryOfTourismApproval}`,
                  BUSINESS.credentials.memberships.length > 0 &&
                    `Member: ${BUSINESS.credentials.memberships.join(', ')}`
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            )}
            {BUSINESS.sameAs.some(url => url !== BUSINESS.googleMapsUrl) && (
              <p className="flex flex-wrap gap-x-3 justify-center sm:justify-start">
                {BUSINESS.sameAs.filter(url => url !== BUSINESS.googleMapsUrl).map(url => (
                  <a key={url} href={url} target="_blank" rel="noopener noreferrer me" className="hover:underline py-2">
                    {socialLabel(url)}
                  </a>
                ))}
              </p>
            )}
          </div>
          <p className="flex items-center gap-2">
            <span>Specializing in Rajasthan, Golden Triangle, Agra & North India</span>
            <span>·</span>
            <a href="tel:+918126716179" className="text-[#DFCA95] hover:underline font-medium">
              Call +91 8126716179
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
