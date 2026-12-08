import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Ramix IPTV (RamixIPTV): About Us & What We Offer';
const description =
  'Ramix IPTV, also typed RamixIPTV or Ramix TV: who is behind the best IPTV subscription and how it works: 50,000+ channels, 200,000+ VOD titles, 24/7 help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path, absoluteTitle: true });

const values = [
  { icon: 'doc', title: 'Everything in the open', text: 'Prices, install guides and [policies](/terms-of-service/) are public, so you choose with the facts in front of you.' },
  { icon: 'devices', title: 'Hardware you own', text: 'Ramix IPTV runs on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide for each device', text: 'Every [install guide](/installation/) covers a single device, so you only read the steps that apply to you.' },
  { icon: 'chat', title: 'Replies from people', text: 'Your message reaches a team member who looks at your actual setup. Start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About Ramix IPTV"
        lead="Ramix IPTV is a [4K IPTV service](/features/) for people who want live TV, sport and movies on their own schedule, with no cable contract, no dish and no technical skills needed."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/player/rx-abc-morning-show.webp" alt="Local network stations and a morning show in the Ramix IPTV player, with the programme guide below" width={1920} height={980} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What we do</h2>
            <p>
              We send live channels and an on-demand library through your home internet, in up to 4K. You put a player on a <Link href="/devices/">device you already own</Link>, type the login we send, and the full line-up appears sorted by type and country.
            </p>
            <h2>Why we built Ramix IPTV</h2>
            <p>
              Few homes watch on one screen any more. The match is on in the lounge, someone follows a series on a tablet and the news runs on a phone. Ramix IPTV is shaped around that: <Link href="/pricing/">plans you read at a glance</Link>, a <Link href="/free-trial/">free trial</Link> before any commitment and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Ramix IPTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Our approach" title="Four principles we stick to" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for the USA, Canada and Europe</h2>
          <p>
            Ramix IPTV is built for viewers in the USA, Canada and Europe. The line-up holds national and local channels from those regions plus packages from the rest of the world. Hunting for something specific? Read the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>A panel for resellers</h2>
          <p>
            Independent sellers can offer Ramix IPTV to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and prices they set themselves.
          </p>
          <h2>Respect for rights holders</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Open the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Want to speak to the Ramix IPTV team?" text="Message us on WhatsApp before you buy. Many answers already sit in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
