import { usePageMeta } from '../hooks/usePageMeta';
import Hero from '../components/home/Hero';
import Marquee from '../components/home/Marquee';
import Manifesto from '../components/home/Manifesto';
import Services from '../components/home/Services';
import Showcase from '../components/home/Showcase';
import Clients from '../components/home/Clients';
import Process from '../components/home/Process';
import Cta from '../components/home/Cta';

// Hidden for now: the stats counters (components/home/Stats.jsx, after
// <Manifesto />) and the "Selected work" scroller (components/home/Work.jsx,
// after <Showcase />). Import them and put them back in place to restore.
export default function Home() {
  usePageMeta();
  return (
    <main id="home">
      <Hero />
      <Marquee />
      <Manifesto />
      <Services />
      <Showcase />
      <Clients />
      <Process />
      <Cta />
    </main>
  );
}
