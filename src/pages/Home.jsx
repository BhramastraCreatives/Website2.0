import Hero from '../components/home/Hero';
import Marquee from '../components/home/Marquee';
import About from '../components/home/About';
import Manifesto from '../components/home/Manifesto';
import Services from '../components/home/Services';
import Showcase from '../components/home/Showcase';
import WhyUs from '../components/home/WhyUs';
import Process from '../components/home/Process';
import Work from '../components/home/Work';
import Clients from '../components/home/Clients';
import HomeFaq from '../components/home/HomeFaq';
import Cta from '../components/home/Cta';

// Hidden for now: the stats counters (components/home/Stats.jsx). Their
// numbers aren't verified, so keep them off the page until they are.
export default function Home() {
  return (
    <main id="home">
      <Hero />
      <Marquee />
      <About />
      <Manifesto />
      <Services />
      <Showcase />
      <WhyUs />
      <Process />
      <Work />
      <Clients />
      <HomeFaq />
      <Cta />
    </main>
  );
}
