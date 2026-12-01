import { usePageMeta } from '../hooks/usePageMeta';
import Hero from '../components/home/Hero';
import Marquee from '../components/home/Marquee';
import Manifesto from '../components/home/Manifesto';
import Stats from '../components/home/Stats';
import Services from '../components/home/Services';
import Showcase from '../components/home/Showcase';
import Work from '../components/home/Work';
import Clients from '../components/home/Clients';
import Process from '../components/home/Process';
import Cta from '../components/home/Cta';

export default function Home() {
  usePageMeta();
  return (
    <main id="home">
      <Hero />
      <Marquee />
      <Manifesto />
      <Stats />
      <Services />
      <Showcase />
      <Work />
      <Clients />
      <Process />
      <Cta />
    </main>
  );
}
