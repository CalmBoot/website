// Who publishes CalmBoot, as schema.org structured data: on every page, so an
// agent or a search engine reading any one of them knows the company, its
// office, how to reach it and its public profiles. Only facts /legal/ states.
import { APP_NAME, COMPANY, GITHUB_ORG, SITE, SOURCE } from "../site";

/** The organization's node id; other objects refer to it instead of repeating it. */
export const ORG_ID = `${SITE}/#organization`;

export const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Software Hive",
  legalName: COMPANY.name,
  url: COMPANY.site,
  logo: COMPANY.logo,
  email: COMPANY.email,
  vatID: COMPANY.vat,
  identifier: [
    { "@type": "PropertyValue", propertyID: "EUID", value: COMPANY.euid },
    { "@type": "PropertyValue", propertyID: "Trade Register number", value: COMPANY.register },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.office.street,
    addressLocality: COMPANY.office.village,
    postalCode: COMPANY.office.postalCode,
    addressRegion: COMPANY.office.county,
    addressCountry: COMPANY.office.countryCode,
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: COMPANY.email,
      url: `${SITE}/legal/`,
      availableLanguage: ["English", "Romanian"],
    },
    {
      "@type": "ContactPoint",
      contactType: "security",
      email: COMPANY.email,
      url: `${SOURCE}/security/policy`,
    },
  ],
  brand: { "@type": "Brand", name: APP_NAME, url: `${SITE}/`, logo: `${SITE}/icon-180.png` },
  sameAs: [GITHUB_ORG],
};
