import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Ramix IPTV Features – 4K, EPG & Up to 3 Screens';
const description =
  'Ramix IPTV features: the best IPTV subscription with 50,000+ channels, 200,000+ VOD in 4K & Full HD, an EPG guide, three login types and 24/7 WhatsApp help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV with a guide that is easy to read',
    text: 'Channels are sorted by type and country, each showing its logo and the programme on air. Hop between sport, news and entertainment with the remote and pin favourites to the top.',
    points: ['50,000+ live channels', 'What is on now and next in the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/rx-abc-morning-show.webp',
    alt: 'Local network stations listed by city in the Ramix IPTV player, with a morning show playing and the guide timeline underneath',
    w: 1920,
    h: 980,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles for nights without live sport',
    text: 'Films and series get sections of their own, with posters and ratings. Episodes are arranged by season, and most players pick up at the minute you stopped.',
    points: ['Films and whole series', 'Posters, ratings and short plots', 'Continue where you stopped in most apps'],
    image: '/images/player/rx-netflix-4k-series.webp',
    alt: 'A 4K series category in the Ramix IPTV player, with rows of posters showing year and rating',
    w: 1920,
    h: 952,
  },
  {
    eyebrow: 'Live sport',
    title: 'A game on, whatever the night',
    text: 'Basketball, hockey, baseball, football and motorsport have their own groups, and many matches get a channel to themselves, so the one you want is quick to find.',
    points: ['Sports networks plus single-game channels', 'Start times shown in the guide', 'Up to 3 screens, so two people can follow different games'],
    image: '/images/player/rx-nba-summer-league.webp',
    alt: 'A basketball game on its own channel next to the sports channel list in the Ramix IPTV player',
    w: 1920,
    h: 946,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="Everything a Ramix IPTV plan includes"
        lead="A Ramix IPTV subscription bundles live TV, an on-demand library, a TV guide and a choice of login types. This page shows what each part means in daily use, so you know what you get before you look at the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things you get on every Ramix IPTV plan" id="all-features-title">
            Each of them is part of every [plan](/pricing/), whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to log in" id="login-title">
            We send the login that suits your device. The [login types article](/support/getting-started/#login-types) explains all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It brings in the groups, the EPG and the VOD library in one go, which is why most modern players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>A single web link that almost every player understands, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See each feature on your own TV"
        text="Ask for a [free trial](/free-trial/) or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'Pick my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Try it free"
      />
    </>
  );
}
