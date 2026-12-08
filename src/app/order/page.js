import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Ramix IPTV Order – Pick 3, 6 or 12 Months';
const description =
  'Ramix IPTV order form: select 3, 6 or 12 months, 1 to 3 screens and a device, then confirm on WhatsApp. Each plan has 50,000+ channels, 4K, EPG and 24/7 help.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Place your Ramix IPTV order"
        lead="Select a plan, the number of screens and your device, and Ramix IPTV prepares the WhatsApp message for you. A team member then confirms the total, the payment and the activation in the chat. Prefer to compare first? Open [all prices](/pricing/) or read the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
