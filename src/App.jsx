import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import RequireFunnel from './components/RequireFunnel';
import Home from './pages/Home';

// Inner pages are code-split so the home page loads as little as possible.
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const ServicePage = lazy(() => import('./pages/ServicePage'));
const Work = lazy(() => import('./pages/Work'));
const Contact = lazy(() => import('./pages/Contact'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Audit = lazy(() => import('./pages/Audit'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Payment = lazy(() => import('./pages/Payment'));
const Upsell = lazy(() => import('./pages/Upsell'));
const Thanks = lazy(() => import('./pages/Thanks'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="services/:slug" element={<ServicePage />} />
        <Route path="work" element={<Work />} />
        <Route path="contact" element={<Contact />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="audit" element={<Audit />} />
        <Route path="checkout" element={<RequireFunnel step="package"><Checkout /></RequireFunnel>} />
        <Route path="payment" element={<RequireFunnel step="package"><Payment /></RequireFunnel>} />
        <Route path="upsell" element={<RequireFunnel step="paid"><Upsell /></RequireFunnel>} />
        <Route path="thanks" element={<RequireFunnel step="paid"><Thanks /></RequireFunnel>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
