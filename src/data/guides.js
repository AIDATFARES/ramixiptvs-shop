import { devices } from './devices';

/**
 * Install guides, one per supported device.
 * Steps are app-neutral: the Ramix IPTV team says which login type applies
 * (Xtream Codes, M3U playlist or MAG portal) and which player runs best on
 * the customer's hardware right now.
 */

const loginStep = {
  title: 'Sign in with your Ramix IPTV details',
  body: 'Use the [login type](/support/getting-started/#login-types) we sent you, either Xtream Codes (server address, username, password) or an M3U link. Logins are case-sensitive, and a stray space after the password is the number one cause of a “login failed” message, so type each field with care.',
};

const firstLoadStep = {
  title: 'Wait for the first sync, then save favourites',
  body: 'The first sign-in pulls the channel list and the TV guide, which can take a minute or two. Once it finishes, open a group, play a channel and star the ones you will use every day.',
};

const sharedRequirements = [
  'A live Ramix IPTV plan or free trial and the login sent in the WhatsApp chat',
  'A stable internet line (on a TV, a network cable beats Wi-Fi)',
  'Some free space for a single player app',
];

const sharedFixes = [
  {
    q: 'The app rejects my login',
    a: 'Type the details by hand instead of pasting. Check capital letters and zeros that look like the letter O, and make sure the server address starts with “http://” and ends with its port number. Still stuck? Send a screenshot on the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or stutter',
    a: 'Restart the device and the router, plug in a cable if you can and pause big downloads on the same network. Also confirm you stay inside the screen count of [your plan](/pricing/). The [buffering guide](/blog/fix-iptv-buffering/) walks through every check.',
  },
  {
    q: 'The TV guide is blank',
    a: 'Guide data sometimes lands a few minutes after the first sign-in. If it stays empty, look for “Refresh EPG” or “Update guide” in the app settings, or open the [troubleshooting page](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV stick turns nearly any TV with an HDMI port into a Ramix IPTV screen. You download one player from the Amazon Appstore, enter your [login](/support/getting-started/#login-types) once, and the channel list waits for you every time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV that is signed in to an Amazon account'],
    steps: [
      { title: 'Use Find, then Search', body: 'On the Fire TV home screen, move to Find and open Search. You can also hold the microphone button on the remote and say the name of the player.' },
      { title: 'Get the player', body: 'Open the app page and press Get or Download. Wait for the button to change to Open. Not sure which player to choose? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or closes on its own', a: 'Go to Settings → Applications → Manage Installed Applications, pick the player, then Clear cache and Force stop. Restart the stick under Settings → My Fire TV → Restart. A stick with almost no free space is the usual cause, so remove apps you never open.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield install players straight from Google Play. Once signed in, Ramix IPTV feels like a built-in TV app, and the same login also works on an [Android phone](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Launch Google Play', body: 'On Google TV, open the Apps tab and pick Search for apps. On older Android TV models, start the Google Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team suggested (see [getting started](/support/getting-started/#choosing-a-player)), press Install and then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its first screen', a: 'Open Settings → Apps, choose the player and clear its cache and data. Restart from Settings → System → Restart and sign in once more.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and have an app store full of IPTV players. Some apps let you enter your Ramix IPTV login on the TV, others show a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow almost the same path.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the magnifier to search for the player our team named.' },
      { title: 'Install and start it', body: 'Choose Install, then Open. If the app shows a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or computer, type the code and add your Ramix IPTV M3U link or Xtream details. Other apps let you sign in on the TV. You can also send the code to the [Ramix IPTV team](/contact/) and we will check it with you.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'Store catalogues change by country and model year. Ask us for another app that runs on your set, or put a [Firestick](/installation/firestick/) in an HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS and download apps from the LG Content Store. Install a player there and Ramix IPTV streams on the TV with no extra box. The steps are close to the ones for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models simply label Apps.' },
      { title: 'Add the player', body: 'Search for the player we named, select Install and launch it from the home bar when it is ready.' },
      { title: 'Register the TV or sign in', body: 'If the app displays a MAC address or device key, register it on the player’s website along with your Ramix IPTV playlist. If it does not, enter the login on the TV itself.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks jerky', a: 'Turn off TruMotion (motion smoothing) in the picture settings and use a network cable if possible. The [buffering guide](/blog/fix-iptv-buffering/) explains why wired is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, Ramix IPTV runs inside an App Store player that you control with the Siri Remote, a tidy living-room setup. Guides for every other screen sit in the [install hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current tvOS version'],
    steps: [
      { title: 'Go to the App Store', body: 'From the home screen open the App Store and pick Search.' },
      { title: 'Download the player', body: 'Find the player we suggested, press Get and open it once the download ends.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not start after a tvOS update', a: 'Hold the TV button and choose Restart, or use Settings → System → Restart. If that does not help, delete and reinstall the app, and [let us know](/contact/) if it happens again.' },
    ],
  },
  mag: {
    intro:
      'A MAG box needs no app. It loads Ramix IPTV from a portal that recognises the box by its MAC address. We link the box to your plan and send a [portal address](/support/getting-started/#login-types) for the settings menu.',
    requirements: ['A MAG box connected to the TV and the internet', 'The MAC address from the sticker under the box (it usually begins with 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the sticker to Ramix IPTV [on WhatsApp](/contact/). We tie it to your plan and reply with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box, go to Settings → System settings → Servers → Portals.' },
      { title: 'Enter the portal', body: 'Call Portal 1 “Ramix IPTV”, type the portal URL exactly as we sent it and press OK to store it.' },
      { title: 'Reboot the box', body: 'Pick Restart portal, or unplug the box for ten seconds. The channel list loads while it starts up.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” shows at start-up', a: 'Compare the MAC address you sent with the sticker, character by character, look for typos in the portal URL and restart. The [login types article](/support/getting-started/#login-types) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, Ramix IPTV goes where you go on iPhone and iPad: the kitchen, the garden or a hotel abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Centre and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings → Mobile Data (Cellular) and let the player use data. Live TV eats a lot of it, and the [buffering guide](/blog/fix-iptv-buffering/) has ideas to keep usage down.' },
    ],
  },
  android: {
    intro: 'Google Play offers many IPTV players for Android phones and tablets, so Ramix IPTV can come along wherever you have a [steady connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon during playback to send the channel to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen goes dark', a: 'Open Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can use a dedicated IPTV player from the Microsoft Store or load the playlist into a media player like VLC. The [Mac guide](/installation/mac/) follows nearly the same steps.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, pick Media → Open Network Stream, paste your [M3U link](/support/getting-started/#login-types) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays only one channel', a: 'Open View → Playlist (Ctrl + L) to list every channel and jump between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, Ramix IPTV runs in a native Mac App Store player or in VLC with the playlist loaded, just as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS version'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your Ramix IPTV login. In VLC, pick File → Open Network, paste your [M3U link](/support/getting-started/#login-types) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window → Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS refuses to open the app', a: 'Apps from outside the App Store may need approval under System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you doubt a file.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `What is the right player for ${d.short}?`,
          a: 'Apps change quickly, so the [Ramix IPTV team](/contact/) tells you which one runs well on your exact model today. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Does one plan cover ${d.short} and my other screens?`,
          a: 'Yes. Install the player on every device you own. How many can stream together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
