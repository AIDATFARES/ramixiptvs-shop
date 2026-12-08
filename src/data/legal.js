import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that match how this website really works (no customer
 * accounts, no tracking cookies, no payments on the site; forms only prepare
 * a WhatsApp message). Bracketed placeholders mark details the operator still
 * has to add. Have the text reviewed, ideally by a lawyer; while
 * `legalReviewed` is false every page carries a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-08';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Ramix IPTV”, “we”, “us”)` : 'Ramix IPTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Ramix IPTV Terms of Service – Orders, Screens, Refunds',
    metaDescription: 'Ramix IPTV terms of service for the best IPTV subscription: how an order is confirmed, screens per plan, household use, refunds and support rules.',
    description: 'The rules for using this website and for any Ramix IPTV subscription you buy.',
    sections: [
      { h: '1. Who is covered', p: [`These terms apply to every visitor of ${domain} and to each subscription supplied by ${operator}. Placing an order means you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What you get', p: ['Ramix IPTV gives you access to an internet television service. Once your order is confirmed we send a login that you enter in a compatible player app made by someone else. We neither build, sell nor control those apps.', 'The channel and VOD line-up moves over time. If one channel matters to you, ask [the team](/contact/) before you pay, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and payment', p: ['Orders are placed by messaging us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which merely prepare that message. The website takes no payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the payment options in the chat once you order.'] },
      { h: '4. Screens and household use', p: ['Every plan lets a set number of screens play together. You may install the player on more devices, but only that many can stream at the same moment.', 'Your login is meant for your own household. Passing it to people outside your home, reselling it or posting it online is not allowed, and such lines may be suspended. Reselling is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You agree not to use the service for anything unlawful, not to disrupt it, not to record or redistribute streams and not to get around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service running smoothly, yet the result also depends on your internet line, your device and third-party apps, which we do not control. We cannot promise uninterrupted service.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. Our [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['As far as the law permits, Ramix IPTV is not liable for indirect or consequential loss linked to use of the service. Nothing here removes your legal rights as a consumer.'] },
      { h: '10. Changes', p: ['We may update these terms from time to time. The date shown at the top of the page marks the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms can reach us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Ramix IPTV Privacy Policy – No Accounts or Tracking',
    metaDescription: 'Ramix IPTV privacy policy: no user accounts or tracking cookies, forms that only open WhatsApp, the little subscription data we keep and your rights.',
    description: 'What this website and the Ramix IPTV team collect, why we collect it and what you can do about it.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy describes how ${operator} handles personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['The website has no customer accounts and does not keep what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run in your browser and open WhatsApp with a ready message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may handle routine technical data such as IP address, browser type and requested pages, so that the site can be delivered securely.'] },
      { h: '3. Cookies and storage', p: ['We use no advertising or analytics cookies. The site stores a single session flag in your browser so the WhatsApp tip stays closed once you dismiss it. If that changes, we will update this policy and ask for consent where the law requires it.'] },
      { h: '4. WhatsApp conversations', p: ['When you write to us on WhatsApp we can see your number, profile name and messages. We use them to answer you, handle your order and give support. WhatsApp is run by WhatsApp LLC / Meta, and its own privacy policy covers how it processes messages.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. Retention', p: ['Subscription and support records are kept for as long as they are needed to run the service and meet legal duties, then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. It is shared only with providers needed to operate the service, or when the law demands it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you more rights.`] },
      { h: '9. Updates', p: ['This policy may change. The “last updated” date above marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Ramix IPTV Refund Policy – 5-Day Technical Window',
    metaDescription: 'Ramix IPTV refund policy: report a technical fault within 5 days of purchase and, if support cannot solve it, ask for your money back. Steps inside.',
    description: 'When a Ramix IPTV subscription can be refunded and how to ask for it.',
    sections: [
      { h: '1. Check before you pay', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or specific channels before paying. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you from using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. Should we be unable to fix it in that time, you may ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To request a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot solve. They normally do not apply when the cause is an internet line below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try to fix it first', p: ['Most problems, such as [login errors](/support/troubleshooting/#login-error), picking a player or [buffering](/blog/fix-iptv-buffering/), are solved fast. Please let the team help before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds go back through the original payment method where that is possible. How long it takes depends on the method.'] },
      { h: '6. Your statutory rights', p: ['Nothing in this policy limits the rights you hold under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Ramix IPTV DMCA & Copyright Policy – Notice Steps',
    metaDescription: 'Ramix IPTV DMCA and copyright policy: how rights holders send a notice, what it has to contain, how counter-notices work and how repeat infringement is handled.',
    description: 'How rights holders can raise a copyright concern with Ramix IPTV, and how counter-notices are dealt with.',
    sections: [
      { h: '1. Our position', p: ['Ramix IPTV respects the rights of content owners and expects its customers to do the same. We review every copyright notice and act on valid ones, which can mean removing or disabling access to the material in question.'] },
      { h: '2. Sending a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should contain:`], list: ['A physical or electronic signature of the rights holder or of a person authorised to act for them', 'A description of the copyrighted work you believe has been infringed', 'The material or channel concerned, described precisely enough for us to find it', 'Your full name, postal address, phone number and email address', 'A statement that you believe in good faith that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed by mistake, you can send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['We may suspend or end the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this website belong to their owners and appear only to describe [compatibility](/devices/). Naming them does not mean endorsement.'] },
    ],
  },
};
