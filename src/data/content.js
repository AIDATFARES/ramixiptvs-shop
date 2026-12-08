/** Marketing content blocks. Every claim in this file must stay accurate for Ramix IPTV. */

/**
 * Content sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from every league', text: 'Home leagues, cup nights in Europe and international breaks. The guide lists each kick-off time long before the whistle.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, MLB and NHL', text: 'Sports networks and one-game channels side by side, so the fixture you want stands out on a night with a dozen matches.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sport', text: 'Race weekends, boxing cards and MMA events have their own groups and are easy to spot while they are on air.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A deep film library', text: 'Fresh releases, classics and genre shelves inside a 200,000+ title VOD library, every title with a poster and a short summary.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Complete series to binge', text: 'Open a show, choose a season, press play. Begin at episode one or carry on from where you left off yesterday.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A dedicated 4K shelf', text: 'Ultra HD channels and titles sit together, with Full HD versions close by for slower lines or older screens.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'National and international news channels on all day, from the early bulletin to breaking coverage at night.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Big networks and their regional stations, listed city by city with the current show and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, cooking and music', text: 'Travel, food, nature, reality and music channels for the evenings when no big match is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Channels for children', text: 'Cartoon and kids’ channels have their own group, and most players let you hide the adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole family', text: 'Animated features and family-friendly movies in the on-demand library, ready for a Sunday afternoon on the sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Television from back home', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful for homes that watch in two languages.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Choose 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Want to test first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare the plans' },
  { n: 2, title: 'Send us a WhatsApp message', text: 'The button opens a message that is already written. When payment is agreed, your [Xtream, M3U or MAG login](/support/getting-started/) comes back in the same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install a player and press play', text: 'Follow the [guide for your device](/installation/), type the login and the channel list loads. If you get stuck, someone from the team is online.', href: '/installation/', cta: 'Browse the guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots (D:/iptv img/tv): app title bar cropped, upscaled
 * to 1920px wide and served without re-compression. Captions describe only
 * what is visible; the channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: '4K movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'rx-netflix-4k-series': [1920, 952], 'rx-anime-library': [1920, 951], 'rx-disney-series': [1920, 951],
  'rx-college-football-live': [1920, 951], 'rx-nba-summer-league': [1920, 946], 'rx-mlb-at-bat': [1920, 946],
  'rx-general-news-hour': [1920, 947], 'rx-world-news-live': [1920, 950], 'rx-sports-studio-talk': [1920, 946],
  'rx-f1-paddock': [1920, 946], 'rx-ucl-replay-night': [1920, 952], 'rx-ucl-replay-day': [1920, 950],
  'rx-hbo-drama': [1920, 918], 'rx-abc-morning-show': [1920, 980], 'rx-cbs-saturday-feature': [1920, 971],
  'rx-tsn-hockey': [1920, 968],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'gridiron', cat: 'sport', tag: 'Football', image: S('rx-college-football-live'), title: 'A Saturday college football game', text: 'A live game on a sports network, with the other matchups of the day and their start times listed beside it.' },
  { id: 'series-4k', cat: 'vod', tag: '4K series', image: S('rx-netflix-4k-series'), title: 'Series in Ultra HD', text: 'Poster tiles with year and rating for a 4K series category, next to a long list of other series groups.' },
  { id: 'hockey', cat: 'sport', tag: 'Hockey', image: S('rx-tsn-hockey'), title: 'NHL game with the schedule underneath', text: 'An ice hockey match in the player window, a sports channel list on the left and the evening programme strip below.' },
  { id: 'drama', cat: 'live', tag: 'Premium', image: S('rx-hbo-drama'), title: 'A premium drama channel', text: 'A period drama in the preview window, with the rest of that premium group listed on the side.' },
  { id: 'hoops', cat: 'sport', tag: 'Basketball', image: S('rx-nba-summer-league'), title: 'Basketball, one channel per game', text: 'A separate channel for each match, here showing the final minutes of a summer-league game.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('rx-anime-library'), title: 'An anime shelf in poster form', text: 'Long-running series and new seasons next to each other, every tile with a rating and a release year.' },
  { id: 'morning', cat: 'live', tag: 'Networks', image: S('rx-abc-morning-show'), title: 'Regional stations of a major network', text: 'Local channels sorted by city, a morning show on air and the timeline guide showing what airs next.' },
  { id: 'replay-night', cat: 'sport', tag: 'Soccer', image: S('rx-ucl-replay-night'), title: 'European club football replay', text: 'A replay channel with the match clock and the score sitting in the corner of the picture.' },
  { id: 'world-news', cat: 'live', tag: 'World news', image: S('rx-world-news-live'), title: 'World news all day long', text: 'A news category where each channel lists its current show next to the live picture.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('rx-mlb-at-bat'), title: 'Baseball game by game', text: 'Channels named after the teams and the first pitch, with a batter at the plate in the live window.' },
  { id: 'family-series', cat: 'vod', tag: 'Family', image: S('rx-disney-series'), title: 'Cartoons and family series', text: 'A family category ordered by date added, with animated and live-action artwork across the grid.' },
  { id: 'paddock', cat: 'sport', tag: 'Motorsport', image: S('rx-f1-paddock'), title: 'Race day in the paddock', text: 'A motorsport group with channels in several languages, showing a paddock interview before the start.' },
  { id: 'bulletin', cat: 'live', tag: 'News', image: S('rx-general-news-hour'), title: 'General channels at bulletin time', text: 'A group of general-entertainment channels, each with its current programme, while an evening bulletin plays.' },
  { id: 'replay-day', cat: 'sport', tag: 'Soccer', image: S('rx-ucl-replay-day'), title: 'A full match, replayed by day', text: 'A second club-football replay channel, this one mid-match with the scoreline across the top.' },
  { id: 'feature', cat: 'live', tag: 'Local TV', image: S('rx-cbs-saturday-feature'), title: 'A weekend story on a local channel', text: 'A regional station airing a Saturday feature from a country store, with the next shows queued in the guide.' },
  { id: 'studio', cat: 'sport', tag: 'Sports TV', image: S('rx-sports-studio-talk'), title: 'A numbered premium sports package', text: 'Premium sports channels listed one by one, while a studio analysis show runs in the player.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'main regions' },
];

export const features = [
  { icon: 'spark', title: 'Sharp pictures, up to 4K', text: 'Many channels and titles stream in 4K Ultra HD and the rest in Full HD. What you actually see also depends on your device and on [your internet line](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A real programme guide', text: 'The [EPG](/support/getting-started/#epg-guide) loads in supported apps, so you read tonight’s schedule instead of zapping through channels.' },
  { icon: 'devices', title: 'Plays on gear you own', text: 'Add a player app to a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login options', text: 'Xtream Codes, an M3U link or a MAG portal. The [login types article](/support/getting-started/#login-types) tells you which suits which app.' },
  { icon: 'grid', title: 'Groups that stay tidy', text: 'Sport, news, movies, kids and world TV are sorted by type and country, so the [channel line-up](/channels/) is simple to browse.' },
  { icon: 'screens', title: 'One, two or three screens', text: 'Install the app on as many devices as you wish. The [screen count in your plan](/pricing/) is how many may play at the same moment.' },
  { icon: 'chat', title: 'People, not a ticket queue', text: 'Message the [support team](/support/) at any hour. A real person looks at your setup and answers with a fix.' },
  { icon: 'gift', title: 'Test it before paying', text: 'Request a [free trial](/free-trial/) and see how the picture holds up on your own TV and internet first.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial first', text: 'A [free trial](/free-trial/) lets you test Ramix IPTV on your own screen before you pay anything.' },
  { icon: 'plans', title: 'Prices without surprises', text: '[Each plan](/pricing/) shows its length, its screens and its monthly cost. No contract, no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault blocks playback and support cannot repair it, the [refund policy](/refund-policy/) covers the first 5 days.' },
  { icon: 'globe', title: 'Made for 3 regions', text: 'Built for viewers in the USA, Canada and Europe, with channels gathered from every part of the world.' },
];
