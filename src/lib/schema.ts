/**
 * Shared structured data (JSON-LD) for beaconledger.com.
 *
 * The business is described once here and emitted on every page by
 * BaseLayout. Page-level schema (Service, Article, Person, …) points back to it
 * with `orgRef` instead of repeating the details.
 *
 * Only facts already stated on the site belong here: no ratings, reviews,
 * street address or social profiles until they are real and on the site.
 * The Google Business Profile is real and linked from the footer and contact
 * page, so it is listed in sameAs, with the Companies House record. These
 * also tell search engines and AI assistants which "Beacon" business this is,
 * since other firms use similar names and domains. The LinkedIn company page
 * is real (supplied by Femi, 20 Dec 2026) and linked from the footer.
 */

import { GOOGLE_PROFILE_URL } from './google-profile';

export const SITE = 'https://www.beaconledger.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/107739500';
export const ORG_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;
export const FOUNDER_ID = `${SITE}/about#femi-dieni`;

/** Reference to the business, for `provider`, `publisher`, `worksFor`, … */
/** Where the business works: Birmingham and the surrounding areas. */
export const AREA_SERVED = [
  { '@type': 'City', name: 'Birmingham' },
  { '@type': 'AdministrativeArea', name: 'West Midlands' },
];

export const orgRef = { '@id': ORG_ID };

/** Reference to Femi, for `author` and `founder`. */
export const founderRef = { '@id': FOUNDER_ID };

export const organization = {
  '@type': 'AccountingService',
  '@id': ORG_ID,
  name: 'Beacon & Ledger',
  alternateName: ['Beacon & Ledger Accounting and Consulting', 'Beacon and Ledger'],
  legalName: 'Beacon & Ledger Accounting and Consulting Ltd',
  url: `${SITE}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE}/favicon.png`,
    width: 180,
    height: 180,
  },
  image: `${SITE}/og-image.png`,
  description:
    'Birmingham-based accountants and business advisors for startups and new businesses. Xero partner. ACCA-qualified. AAT Licensed. Website: beaconledger.com.',
  telephone: '+447579005639',
  email: 'hello@beaconledger.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Birmingham',
    addressRegion: 'West Midlands',
    addressCountry: 'GB',
  },
  areaServed: AREA_SERVED,
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '17:00',
    },
  ],
  identifier: {
    '@type': 'PropertyValue',
    propertyID: 'Companies House company number',
    value: '16537737',
  },
  founder: founderRef,
  sameAs: [
    GOOGLE_PROFILE_URL,
    'https://find-and-update.company-information.service.gov.uk/company/16537737',
    LINKEDIN_URL,
  ],
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'AAT Licensed Accountant',
    },
  ],
  knowsAbout: [
    'Startup accounting',
    'Xero',
    'VAT',
    'Payroll',
    'Annual Accounts',
    'Corporation Tax',
    'Management Accounts',
    'Business Advisory',
  ],
};

export const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'Beacon & Ledger',
  url: `${SITE}/`,
  inLanguage: 'en-GB',
  publisher: orgRef,
};

/** Turns a root-relative path into an absolute www URL. */
export const abs = (path: string) =>
  path.startsWith('http') ? path : `${SITE}${path === '/' ? '/' : path}`;
