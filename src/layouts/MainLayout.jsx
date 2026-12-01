import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import SvgDefs from '../components/SvgDefs';
import Loader from '../components/Loader';
import ScrollProgress from '../components/ScrollProgress';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ChatWidget from '../components/ChatWidget';
import PointerEffects from '../components/PointerEffects';
import ScrollManager from '../components/ScrollManager';

// Shell shared by every page: navigation, footer, chat and global effects.
export default function MainLayout() {
  return (
    <>
      <SvgDefs />
      <Loader />
      <ScrollProgress />
      <ScrollManager />
      <ChatWidget />
      <PointerEffects />
      <Navbar />
      <Suspense fallback={<main className="page page--loading" aria-busy="true" />}>
        <Outlet />
      </Suspense>
      <Footer />
    </>
  );
}
