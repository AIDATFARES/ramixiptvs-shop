export const faqCategories = [
  {
    id: 'basics',
    title: 'About Ramix IPTV',
    items: [
      { q: 'What exactly is Ramix IPTV?', a: 'Ramix IPTV is an IPTV subscription. In place of a cable box or a satellite dish, television arrives over your internet line and plays in a player app on your Smart TV, stick, phone or computer. One login opens 50,000+ live channels and 200,000+ VOD movies and series. Every device has its own [install guide](/installation/).' },
      { q: 'Is it Ramix IPTV, RamixIPTV or Ramix TV?', a: 'All three lead to the same place. The brand is written Ramix IPTV, and plenty of people search for RamixIPTV, Ramix TV or ramixiptvs. You are on the right website whichever spelling you typed.' },
      { q: 'What does every plan include?', a: 'Each plan carries the full line-up: 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD streams and an EPG guide. Plans differ only in length and in how many screens can play together. More on the [channels page](/channels/).' },
      { q: 'Do I need a dish, an aerial or a cable box?', a: 'No. You need internet, a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Can I try it for free?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture on your own TV and line before paying.' },
      { q: 'Which countries is the service built for?', a: 'It is made for homes in the USA, Canada and Europe, and the channel list comes from all over the world. If you live elsewhere, [ask the team](/contact/) first and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan run?', a: 'Choose 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) shows the full price of every plan and its cost per month.' },
      { q: 'What is a screen?', a: 'A screen is a device that is playing at that moment. You may install the app on as many devices as you like. Your plan sets how many of them can stream together.' },
      { q: 'Is a 2-screen plan cheaper than two separate plans?', a: 'Yes. A 2-screen plan costs 10% less than two 1-screen plans of the same length.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually, yes. [Contact us](/contact/) with your current plan and the team explains how to add a screen or extend.' },
      { q: 'Does my plan renew on its own?', a: 'No. This website holds no card details, so nothing renews automatically. You choose when to renew, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices work with it?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. See the [devices page](/devices/).' },
      { q: 'Which player app should I choose?', a: 'It depends on your device. When you order, the team suggests a player that runs well on your model today. The [login types article](/support/getting-started/#login-types) explains what each kind of app needs.' },
      { q: 'Can I watch when I travel?', a: 'Yes. The login works on any internet connection, at home or abroad, as long as you stay inside your plan’s screen count.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and signing in',
    items: [
      { q: 'How will I get my login?', a: 'Once your order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address in the WhatsApp chat.' },
      { q: 'Is the setup hard?', a: 'No. You install a player, type in the login and wait for the first load. Each [install guide](/installation/) takes a few minutes, and the team can talk you through it live.' },
      { q: 'Is there a TV guide?', a: 'Yes. The EPG is included and appears in apps that support it, showing what is on now and next. See the [EPG help article](/support/getting-started/#epg-guide).' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and activates your line inside WhatsApp. The website itself never takes a payment.' },
      { q: 'What if it does not work for me?', a: 'If a technical problem stops you watching and our team cannot fix it within 5 days of purchase, you can ask for a refund. The details are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How fast must my internet be?', a: 'Allow about 10 Mbps per Full HD stream and 25 Mbps or more per 4K stream. A network cable is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) goes through each check in order.' },
      { q: 'One channel will not load. What now?', a: 'Open two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). More fixes sit on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'At any hour. People answer WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the trial really cost nothing?', a: 'Correct. You give no card details and pay nothing. The team sends your test access on WhatsApp.' },
  { q: 'What should I check during the trial?', a: 'Try live channels, the TV guide and the picture on your own device and line. List the channels you care about in the form, and read our [plan guide](/blog/choose-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is charged. If you like it, pick a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Choose “MAG portal” in the form and send the MAC address from the label under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit pays for one month of service on one client connection. A 12-month single-screen line takes 12 credits, and a 3-month two-screen line takes 6.' },
  { q: 'Who sets my client prices?', a: 'You do. Charge what your market accepts, and use the [profit calculator](/reseller/#calculator) for a quick margin estimate.' },
  { q: 'How do I get my panel?', a: 'Pick a credit pack and send the request on WhatsApp. When payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before I buy?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who helps my customers?', a: 'You are the first contact for your clients. Ramix IPTV supports you, the reseller, on WhatsApp around the clock, and your clients can use the public [install guides](/installation/).' },
];
