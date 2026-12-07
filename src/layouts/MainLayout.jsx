import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import SvgDefs from '../components/SvgDefs';
import Loader from '../components/Loader';
import ScrollProgress from '../components/ScrollProgress';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PointerEffects from '../components/PointerEffects';
import ScrollManager from '../components/ScrollManager';
import { usePageMeta } from '../hooks/usePageMeta';

// Shell shared by every page: navigation, footer and global effects.
// The Lily chat (components/ChatWidget.jsx) is switched off for now. To restore
// it, import ChatWidget, render <ChatWidget /> after <ScrollManager />, and put
// back the phone-width footer padding noted in components/Footer.css.
export default function MainLayout() {
  usePageMeta();
  return (
    <>
      <SvgDefs />
      <Loader />
      <ScrollProgress />
      <ScrollManager />
      <PointerEffects />
      <Navbar />
      <Suspense fallback={<main className="page page--loading" aria-busy="true" />}>
        <Outlet />
      </Suspense>
      <Footer />
    </>
  );
}
