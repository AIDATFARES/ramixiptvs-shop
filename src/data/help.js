/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'Ramix IPTV Help – Order, Login Types & TV Guide',
    metaDescription: 'Ramix IPTV getting started: how the best IPTV subscription works day one, from ordering and your Xtream or M3U login to the TV guide and 50,000+ channels.',
    intro: 'What to know on day one, from picking a plan to watching your first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose your screens and months on the [pricing page](/pricing/) or fill in the [order form](/order/). Both open WhatsApp with your choice already typed, so you only press send.',
          'A team member answers in the chat, confirms the price and how to pay, then activates your line. This website never charges you itself.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U and MAG portal',
        body: [
          'You receive one of three login types. **Xtream Codes** means a server address plus a username and password. An **M3U link** is a playlist address that most players accept. A **MAG portal** is a web address you type into a MAG box.',
          'Xtream Codes is normally the smoothest, because the app loads the channel groups, the TV guide and the VOD library in one go. An M3U link is a handy fallback for desktop players like VLC.',
        ],
      },
      {
        slug: 'epg-guide',
        title: 'What the EPG TV guide does',
        body: [
          'EPG stands for electronic programme guide, the grid that shows what is on now and what comes next on every channel. Ramix IPTV includes it, and it shows up in each app that can read guide data.',
          'The grid can need a few minutes to fill after the first sign-in. If it stays blank, use the refresh option in the player settings or read the [empty guide fix](/support/troubleshooting/#empty-guide).',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'Ramix IPTV plays inside third-party player apps. The best one depends on your device, so the team names one that works well on your model today.',
          'Install it and follow the [guide for your device](/installation/). You can put the player on several devices; your plan decides how many stream at the same time.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'The first sign-in',
        body: [
          'Enter the login exactly as sent. It is case-sensitive, and a space at the end triggers an error. The first sync downloads the channel list and the guide, which may take a minute or two.',
          'When it ends, star the channels you watch most so they sit at the top of your list.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial runs',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and a few channels you want to test. It opens WhatsApp with the answers ready.',
          'The team sends the trial login in the chat. It costs nothing, and you only pick a plan if you like what you see. Our [plan guide](/blog/choose-iptv-plan/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Ramix IPTV Fixes – Buffering, Login & Guide Problems',
    metaDescription: 'Ramix IPTV troubleshooting for the #1 IPTV subscription: fast fixes for buffering, a rejected login, an empty TV guide, a dead channel or a crashing app.',
    intro: 'Quick answers to the problems we hear about most. If none of them works, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels freeze or buffer',
        body: [
          'Restart the device and the router, then try a network cable instead of Wi-Fi. Pause big downloads, game updates and other streams in the house.',
          'Also check that you are within the screen count of your plan, since a phone or a second TV left playing still counts. The [buffering guide](/blog/fix-iptv-buffering/) goes through every check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app says the login is wrong',
        body: [
          'Retype the details by hand. Watch for capital letters, a zero against the letter O, and a missing “http://” or port number in the server address.',
          'If the error stays, send the [team](/contact/) a photo of the screen. We can check your line and send the details again.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide is blank',
        body: [
          'Guide data often lands a few minutes after the first sign-in. Open the player settings, find “Refresh EPG” or “Update guide” and run it once.',
          'A few apps only load the guide with an Xtream Codes login. If you use an M3U link, ask us whether switching login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Just one channel fails',
        body: [
          'Open two or three other channels. If they play, the fault is that single channel, so send us its exact name and group.',
          'If nothing plays, restart the app and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps shutting down',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a nearly full stick is the usual cause.',
          'If it still closes, reinstall the player or ask the team for another app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'Ramix IPTV Billing – Renewals, Screens & Refunds',
    metaDescription: 'Ramix IPTV billing help for the best IPTV subscription value: renewals, extra screens and the 5-day refund window. Plans from $35, never renewed automatically.',
    intro: 'Renewals, upgrades, refunds and how to keep your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans never renew by themselves, because this website holds no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen? Send your current plan to the [team](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault blocks playback and support cannot fix it within 5 days of purchase, you can ask for a refund. The conditions are written in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login belongs to your own household. Do not post it online or pass it around: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
