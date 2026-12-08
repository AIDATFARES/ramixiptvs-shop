/**
 * Ramix IPTV: central business configuration.
 *
 * Every claim the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * instead of guessing. Only enter facts that are true for Ramix IPTV.
 */

export const site = {
  name: 'Ramix IPTV',
  shortName: 'Ramix IPTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['RamixIPTV', 'Ramix TV', 'Ramix IPTVs', 'ramixiptvs', 'Ramix IPTV subscription', 'ramixiptvs.shop'],
  /** Date of the last meaningful content update — used as the sitemap lastmod. */
  contentUpdated: '2026-12-08',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.ramixiptvs.shop',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'IPTV subscription with 50,000+ live channels and 200,000+ VOD titles, up to 4K.',
  description:
    'Ramix IPTV sells an IPTV subscription for the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series, EPG, 1 to 3 screens, 24/7 WhatsApp help.',
  ogImage: '/og/ramix-share.png',
  themeColor: '#15181d',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi Ramix IPTV, can you tell me more about your IPTV subscription plans?',
  header: 'Hello Ramix IPTV, I have a quick question before I order.',
  support: 'Hello Ramix IPTV, I need a hand with my setup.',
  help: (topic) => `Hello Ramix IPTV, I read "${topic}" in the help centre but the problem is still there.`,
  installation: (device) => `Hello Ramix IPTV, can you walk me through the install on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hi Ramix IPTV, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. How do I go on from here?`,
  planPrice: (planLabel, devices, price) =>
    `Hi Ramix IPTV, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. How do I go on from here?`,
  channels: 'Hello Ramix IPTV, are a few channels I watch part of your line-up? I can send the names.',
  category: (name) => `Hello Ramix IPTV, I want to know more about your ${name} section.`,
  freeTrial: 'Hello Ramix IPTV, I would like to test the service with a free trial.',
  reseller: (credits, price) =>
    credits
      ? `Hello Ramix IPTV, I want the ${credits}-credit reseller pack (${price}).`
      : 'Hello Ramix IPTV, I would like to hear how your reseller program works.',
  resellerDemo: 'Hello Ramix IPTV, could you show me the reseller panel before I buy credits?',
  footer: 'Hello Ramix IPTV, I have a question for your team.',
};
